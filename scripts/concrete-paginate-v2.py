"""V2: genera un DTO de paginación concreto por TIPO DE ÍTEM y conecta servicios+resolvers.

- Clase: <ItemDto>PaginateOutDto con @ObjectType('PaginateOut<ItemSinDto>')
- Archivo: junto al DTO del ítem, '<itemdto>-paginate-out.dto.ts'
- Servicio: Promise<PaginateOutDto<X>> + new PaginateOutDto( -> concreto
- Resolver: @Query(() => PaginateOutDto) + Promise<PaginateOutDto<X>> -> concreto
- Imports SIN extensión .ts
"""
import os
import re

ROOT = 'src/ai-quip'
DTO_FILE_CACHE = None

def find_dto_file(dto):
    global DTO_FILE_CACHE
    if DTO_FILE_CACHE is None:
        DTO_FILE_CACHE = {}
        for root, dirs, files in os.walk('src'):
            if 'coverage' in root: continue
            for fn in files:
                if fn.endswith('.ts'):
                    try:
                        t = open(os.path.join(root, fn), encoding='utf-8', errors='ignore').read()
                    except Exception:
                        continue
                    for cm in re.finditer(r"export (?:abstract )?class (\w+)", t):
                        DTO_FILE_CACHE.setdefault(cm.group(1), os.path.join(root, fn))
    return DTO_FILE_CACHE.get(dto)

def pascal_item(dto):
    # Mtp12Dto -> 'Mtp12' (quita el sufijo Dto) para el nombre GraphQL
    base = dto[:-3] if dto.endswith('Dto') else dto
    return base

def ensure_import_rel(t, symbol, target_file, current_dir):
    rel = os.path.relpath(target_file, current_dir).replace('\\', '/')
    rel = rel[:-3] if rel.endswith('.ts') else rel  # sin extensión
    if not rel.startswith('.'):
        rel = './' + rel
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

generated = {}
changed_files = 0

# 1. servicios: origen de verdad del ítem
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.service.ts'): continue
        sp = os.path.join(root, fn)
        t = open(sp, encoding='utf-8', errors='ignore').read()
        orig = t
        for m in re.finditer(r"Promise<PaginateOutDto<(\w+)>>", t):
            item = m.group(1)
            item_file = find_dto_file(item)
            if not item_file:
                print('AVISO: no encontrado', item)
                continue
            concrete = f"{item}PaginateOutDto"
            gqlname = f"PaginateOut{pascal_item(item)}"
            dto_dir = os.path.dirname(item_file)
            cfile = os.path.join(dto_dir, f"{item.lower()}-paginate-out.dto.ts")
            if concrete not in generated:
                rel_item = os.path.relpath(item_file, dto_dir).replace('\\', '/')
                rel_item = rel_item[:-3] if rel_item.endswith('.ts') else rel_item
                content = f"""import {{ Field, Int, ObjectType }} from '@nestjs/graphql';
import {{ {item} }} from '{rel_item}';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('{gqlname}')
export class {concrete} {{
  @Field(() => Int)
  count: number;

  @Field(() => Int, {{ nullable: true }})
  page: number;

  @Field(() => Int, {{ nullable: true }})
  limit: number;

  @Field(() => Int, {{ nullable: true }})
  totalPages: number;

  @Field(() => [{item}], {{ nullable: true }})
  items: {item}[];

  constructor(items: {item}[] = [], count = 0, page = 1, limit = 10) {{
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }}
}}
"""
                open(cfile, 'w', encoding='utf-8').write(content)
                generated[concrete] = cfile
        # reescribir anotaciones y construcciones
        t = re.sub(r"Promise<PaginateOutDto<(\w+)>>", r"Promise<\1PaginateOutDto>", t)
        t = re.sub(r"new PaginateOutDto\(", lambda m: m.group(0), t)  # placeholder, se resuelve por método
        # por método: new PaginateOutDto dentro de método con concreto X
        method_pat = re.compile(r"(async \w+\([\s\S]*?\): Promise<(\w+)PaginateOutDto>\s*\{)", re.S)
        for m in method_pat.finditer(t):
            concrete = m.group(2)
            start, end = m.start(1), len(t)
            nxt = re.search(r"\n  async |\n\}", t[m.end():])
            end = m.end() + nxt.start() if nxt else len(t)
            block = t[m.start(1):end]
            nb = block.replace("new PaginateOutDto(", f"new {concrete}(")
            t = t[:m.start(1)] + nb + t[end:]
        if 'PaginateOutDto' in t:
            # import concreto(s) y eliminar el genérico si ya no se usa
            generics_left = bool(re.search(r"\bPaginateOutDto\b(?!\w)", t.replace('PaginateOutDto', 'XXX', 0)))
            for sym, cfile in generated.items():
                if f"new {sym}(" in t or f"Promise<{sym}>" in t:
                    t = ensure_import_rel(t, sym, cfile, root)
            if not re.search(r"\bnew PaginateOutDto\(|Promise<PaginateOutDto<", t):
                t = re.sub(r"import \{ PaginateOutDto \} from '[^']*';\n?", "", t)
                t = re.sub(r"import \{([^}]*?)\bPaginateOutDto\b,?", lambda m: "import {" + m.group(1).rstrip(', ').rstrip() if m.group(1).strip().rstrip(', ').rstrip() != 'PaginateOutDto' else "", t)
        if t != orig:
            open(sp, 'w', encoding='utf-8').write(t)
            changed_files += 1

# 2. resolvers
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.resolver.ts'): continue
        rp = os.path.join(root, fn)
        t = open(rp, encoding='utf-8', errors='ignore').read()
        orig = t
        for m in re.finditer(r"Promise<PaginateOutDto<(\w+)>>", t):
            item = m.group(1)
            item_file = find_dto_file(item)
            if not item_file: continue
            concrete = f"{item}PaginateOutDto"
            if concrete not in generated:
                # el servicio puede no haberlo generado aún (mismo cálculo)
                dto_dir = os.path.dirname(item_file)
                cfile = os.path.join(dto_dir, f"{item.lower()}-paginate-out.dto.ts")
                generated[concrete] = cfile
        t = re.sub(r"Promise<PaginateOutDto<(\w+)>>", r"Promise<\1PaginateOutDto>", t)
        t = re.sub(r"@Query\(\(\) => PaginateOutDto\)", lambda m: m.group(0), t)
        method_pat = re.compile(r"(@Query\(\(\) => PaginateOutDto\)\s*async \w+\([\s\S]*?\): Promise<(\w+)PaginateOutDto>)", re.S)
        for m in method_pat.finditer(t):
            concrete = m.group(2)
            t = t.replace(m.group(1), m.group(1).replace("() => PaginateOutDto", f"() => {concrete}"), 1)
        for sym in generated:
            if f"{sym}" in t:
                cfile = generated[sym]
                t = ensure_import_rel(t, sym, cfile, root)
        if not re.search(r"\bPaginateOutDto\b(?!\w)", t.replace("PaginateOutDto", "XXX", 0)) or not re.search(r"(?<![A-Za-z])PaginateOutDto(?![A-Za-z])", t):
            t = re.sub(r"import \{ PaginateOutDto \} from '[^']*';\n?", "", t)
        if t != orig:
            open(rp, 'w', encoding='utf-8').write(t)
            changed_files += 1

print('concretos:', len(generated), '| archivos modificados:', changed_files)
