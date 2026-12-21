"""Genera DTOs de paginación concretos por módulo y reescribe resolvers/servicios.

En lugar de `PaginateOutDto<Mtp12Dto>` (genérico que el plugin no resuelve),
cada módulo obtiene `Mtp12PaginateOutDto` (@ObjectType con items tipados),
que es lo que el frontend necesita para hacer `items { id ... }`.
"""
import os
import re

ROOT = 'src/ai-quip'
generated = 0
rewritten_resolver = 0
rewritten_service = 0

def camel_to_pascal(s):
    return s[0].upper() + s[1:] if s else s

def ensure_import(t, symbol, module_path, current_dir):
    if re.search(r"import\s*\{[^}]*\b" + symbol + r"\b[^}]*\}\s*from\s*'" + re.escape(module_path) + "'", t):
        return t
    rel = os.path.relpath(module_path, current_dir).replace('\\', '/')
    if not rel.startswith('.'):
        rel = './' + rel
    # añadir al import existente de ese módulo o crear uno nuevo
    m = re.search(r"import\s*\{([^}]+)\}\s*from\s*'" + re.escape(rel) + "';", t)
    if m:
        names = [x.strip() for x in m.group(1).split(',') if x.strip()]
        if symbol not in names:
            names.append(symbol)
            t = t[:m.start()] + "import {\n  " + ",\n  ".join(sorted(set(names))) + ",\n} from '" + rel + "';" + t[m.end():]
    else:
        lines = t.split('\n')
        idx = 0
        for i, l in enumerate(lines):
            if l.startswith('import'):
                idx = i
        lines.insert(idx + 1, f"import {{ {symbol} }} from '{rel}';")
        t = '\n'.join(lines)
    return t

# 1. localizar resolvers con PaginateOutDto<XxxDto>
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.resolver.ts'): continue
        rp = os.path.join(root, fn)
        rt = open(rp, encoding='utf-8', errors='ignore').read()
        if 'PaginateOutDto<' not in rt: continue
        # métodos: (decoradores @Query/@Mutation con PaginateOutDto) + firma con Promise<PaginateOutDto<XxxDto>>
        pattern = re.compile(
            r"(@(?:Query|Mutation)\(\(\) => PaginateOutDto[^)]*\)\s*async (\w+)\(.*?\): Promise<PaginateOutDto<(\w+)>>)",
            re.S)
        matches = pattern.findall(rt)
        if not matches: continue
        mod_dir = root
        for full, mname, dto in matches:
            pascal = camel_to_pascal(mname)
            concrete = f"{pascal}PaginateOutDto"
            # localizar archivo que exporta el dto
            dto_path = None
            for cand_root, cand_dirs, cand_files in os.walk(mod_dir):
                if dto_path: break
                for cf in cand_files:
                    if not cf.endswith('.ts') or cf.endswith('.resolver.ts'):
                        continue
                    cpath = os.path.join(cand_root, cf)
                    ct = open(cpath, encoding='utf-8', errors='ignore').read()
                    if re.search(r"export class " + dto + r"\b", ct):
                        dto_path = cpath
                        break
            if not dto_path:
                print(f'AVISO: DTO {dto} no encontrado para {mname} en {mod_dir}')
                continue
            dto_dir = os.path.dirname(dto_path)
            concrete_path = os.path.join(dto_dir, f'{mname}-paginate-out.dto.ts')
            if not os.path.exists(concrete_path):
                rel_item = os.path.relpath(dto_path, dto_dir).replace('\\', '/')
                if not rel_item.startswith('.'):
                    rel_item = './' + rel_item
                content = f"""import {{ Field, Int, ObjectType }} from '@nestjs/graphql';
import {{ {dto} }} from '{rel_item}';

/** Salida paginada concreta generada para la query {mname}. */
@ObjectType('{pascal}PaginateOut')
export class {concrete} {{
  @Field(() => Int)
  count: number;

  @Field(() => Int, {{ nullable: true }})
  page: number;

  @Field(() => Int, {{ nullable: true }})
  limit: number;

  @Field(() => Int, {{ nullable: true }})
  totalPages: number;

  @Field(() => [{dto}], {{ nullable: true }})
  items: {dto}[];

  constructor(items: {dto}[] = [], count = 0, page = 1, limit = 10) {{
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }}
}}
"""
                open(concrete_path, 'w', encoding='utf-8').write(content)
                globals()['generated'] = globals()['generated'] + 1
            # reescribir resolver: decorator + tipo de retorno
            rt = rt.replace(full, full.replace("() => PaginateOutDto", f"() => {concrete}")
                             .replace(f"PaginateOutDto<{dto}>", concrete))
            rt = ensure_import(rt, concrete, os.path.relpath(concrete_path, ROOT).replace('\\', '/'), root)
        if rt != open(rp, encoding='utf-8', errors='ignore').read():
            open(rp, 'w', encoding='utf-8').write(rt)
            globals()['rewritten_resolver'] = globals()['rewritten_resolver'] + 1

print(f'DTOs concretos generados: {generated}, resolvers reescritos: {rewritten_resolver}')
