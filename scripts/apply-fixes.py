"""Aplica todas las correcciones consolidadas de la sesión sobre archivos frescos de git.

Transformaciones (deterministas, en orden):
1. class-validator imports faltantes
2. imports de pagination -> rutas canónicas relativas a ai-quip/config/pagination
3. tipos de ID number -> string (uuid real de CBaseEntity)
4. migración mapper.map/mapArray -> XxxDto.fromEntity
5. casts de save() -> as unknown as Entidad
6. ObjectType->Object en @Field de JSON
7. casts de enums (mtp6-cycle, mtp9)
8. fixes puntuales de resolvers (guards, Int/ID)
"""
import os
import re

def rel_to(target, fromdir):
    r = os.path.relpath(target, fromdir).replace('\\', '/')
    return r if r.startswith('.') else './' + r

CV_SET = {'IsDateString','IsEnum','IsNumber','IsOptional','IsString','MaxLength','Min','Max','IsNotEmpty','IsBoolean','Length','MinLength','IsInt','IsUUID','IsEmail','IsArray','Validate','ValidateIf','Equals','IsIn','MinDate','IsPositive','Contains','Matches','IsDefined','ArrayMinSize','IsObject','Allow','IsAlpha','IsEmpty','Exclude'}

def fix_class_validator(t, p):
    imported = set()
    for lib in [r"'class-validator'", r"'@nestjs/class-validator'", r"'class-transformer'", r"'@nestjs/class-transformer'"]:
        for m in re.finditer(r"import\s*\{([^}]+)\}\s*from\s*" + lib, t):
            imported |= set(x.strip() for x in m.group(1).split(',') if x.strip())
    used = set(re.findall(r'@([A-Z][A-Za-z0-9]+)\s*\(', t))
    missing = (used & CV_SET) - imported
    if not missing:
        return t
    m = re.search(r"import\s*\{([^}]+)\}\s*from\s*'class-validator';", t)
    if m:
        names = sorted(set([x.strip() for x in m.group(1).split(',') if x.strip()] + list(missing)))
        newblock = "import {\n  " + ",\n  ".join(names) + ",\n} from 'class-validator';"
        t = t[:m.start()] + newblock + t[m.end():]
    return t

def fix_pagination_imports(t, root):
    # cualquier forma relativa o de src/ -> ruta relativa a src/ai-quip/config/pagination/dto
    def repl_out(m):
        return "from '" + rel_to('src/ai-quip/config/pagination/dto/paginate-out.dto', root) + "'"
    def repl_args(m):
        return "from '" + rel_to('src/ai-quip/config/pagination/dto/paginate.args', root) + "'"
    t = re.sub(r"from '(?:\.\./)+config/pagination/dto/paginate-out\.dto'", repl_out, t)
    t = re.sub(r"from '(?:\.\./)+config/pagination/dto/paginate\.args'", repl_args, t)
    t = re.sub(r"from 'src/config/pagination/dto/paginate-out\.dto'", repl_out, t)
    t = re.sub(r"from 'src/config/pagination/dto/paginate\.args'", repl_args, t)
    return t

def fix_ids(t):
    t = re.sub(r"async findById\((\w*): number\)", r"async findById(\1: string)", t)
    t = re.sub(r"async delete\((\w*): number\)", r"async delete(\1: string)", t)
    t = re.sub(r"\bid: number\b", "id: string", t)
    t = re.sub(r"\bid\?: number;", "id?: string;", t)
    return t

def fix_mapper(t):
    if 'this.mapper' not in t and 'Mapper' not in t:
        return t
    t = re.sub(r"import \{ Mapper \} from '@automapper/core';\n", "", t)
    t = re.sub(r"import \{ InjectMapper \} from '@automapper/nestjs';\n", "", t)
    t = re.sub(r"\n\s*@InjectMapper\(\) private readonly mapper: Mapper,?", "", t)
    t = re.sub(r"\n\s*private readonly mapper: Mapper,?", "", t)
    def rep_maparray(m):
        items = m.group(1).strip()
        dest = m.group(4) or m.group(5)
        return f"({items} ?? []).map((i) => {dest}.fromEntity(i))" if dest else m.group(0)
    def rep_map(m):
        src = m.group(1)
        dest = m.group(4) or m.group(5)
        return f"{dest}.fromEntity({src})" if dest else m.group(0)
    pat_arr = r"this\.mapper\.mapArray\(\s*([^,;]+?),\s*(?:([A-Za-z0-9_]+) as any|([A-Za-z0-9_]+))\s*,\s*(?:([A-Za-z0-9_]+) as any|([A-Za-z0-9_]+))\s*,?\s*\)"
    pat_map = r"this\.mapper\.map\(([^,;]+?),\s*(?:([A-Za-z0-9_]+) as any|([A-Za-z0-9_]+))\s*,\s*(?:([A-Za-z0-9_]+) as any|([A-Za-z0-9_]+))\s*\)"
    t = re.sub(pat_arr, rep_maparray, t, flags=re.S)
    t = re.sub(pat_map, rep_map, t, flags=re.S)
    return t

def fix_save_casts(t):
    m = re.search(r"@InjectRepository\(\s*([A-Za-z0-9_]+)\s*\)", t)
    ent = m.group(1) if m else None
    if not ent:
        return t
    t = re.sub(r"const (\w+) = await (this\.\w+Repo(?:sitory)?|this\.repository)\.save\(([^;]+)\);",
               rf"const \1 = (await \2.save(\3)) as unknown as {ent};", t)
    t = re.sub(r"return await (this\.\w+Repo(?:sitory)?|this\.repository)\.save\(([^;]+)\);",
               rf"return (await \1.save(\2)) as unknown as {ent};", t)
    return t

def fix_object_type_fields(t):
    t = re.sub(r"@Field\(\(\) => \[ObjectType\]", "@Field(() => [Object]", t)
    t = re.sub(r"@Field\(\(\) => ObjectType\)", "@Field(() => Object)", t)
    return t

def fix_enum_casts(t, p):
    if 'mtp-cycle' in p:
        t = t.replace("serviceToExecute: nextService.serviceCode,", "serviceToExecute: nextService.serviceCode as any,")
        t = t.replace("const saved = await this.mtp10Repo.save(warning);", "const saved = (await this.mtp10Repo.save(warning)) as unknown as Mtp10Warning;")
        t = re.sub(r"serviceToExecute: nextService\.isRG\s*\?\s*'REPAIR'\s*:\s*nextService\.isMaintenance\s*\?\s*'MTL'\s*:\s*'MTL',",
                   "serviceToExecute: (nextService.isRG ? 'REPAIR' : 'MTL') as any,", t)
    if p.endswith('mtp9.service.ts'):
        t = t.replace("where: { brandModel, serviceType, year, month },", "where: { brandModel, serviceType: serviceType as any, year, month },")
        t = t.replace("serviceType: planData.serviceType,", "serviceType: planData.serviceType as any,")
    return t

def fix_resolver_specifics(t, p):
    if p.endswith(('mtp8/mtp8.resolver.ts', 'mtp9/mtp9.resolver.ts')):
        t = t.replace("from '../../../config/security/guards/permissions.guard'", "from '../../config/security/guards/permissions.guard'")
    if p.endswith(('mtp4-2/mtp4-2.resolver.ts', 'mtp6/mtp6.resolver.ts')):
        m = re.search(r"import \{([^}]+)\} from '@nestjs/graphql';", t)
        names = [x.strip() for x in m.group(1).split(',') if x.strip()]
        for extra in ('Int', 'ObjectType'):
            if extra not in names:
                names.append(extra)
        t = t[:m.start()] + "import { " + ", ".join(sorted(set(names), key=str.lower)) + " } from '@nestjs/graphql';" + t[m.end():]
    if p.endswith(('municipality/municipality.resolver.ts', 'current-situation-temp/current-situation-temp.resolver.ts',
                   'email/email.resolver.ts', 'equipment-exploitation/roadmap/roadmap.resolver.ts')):
        t = t.replace("@Args('id', { type: () => Int }) id: number", "@Args('id', { type: () => ID }) id: string")
        m = re.search(r"import \{([^}]+)\} from '@nestjs/graphql';", t)
        names = [x.strip() for x in m.group(1).split(',') if x.strip()]
        if 'ID' not in names:
            names.append('ID')
            t = t[:m.start()] + "import { " + ", ".join(sorted(set(names), key=str.lower)) + " } from '@nestjs/graphql';" + t[m.end():]
    return t

changed = 0
# módulos SIN perfil automapper (ahí sí se migra mapper -> fromEntity)
NO_PROFILE = ('inf', 'calculation-service', 'balance/validation')
for root, dirs, files in os.walk('src/ai-quip'):
    if 'coverage' in root: continue
    for fn in files:
        if not (fn.endswith('.service.ts') or fn.endswith('.resolver.ts')): continue
        p = os.path.join(root, fn)
        rel = p.replace('src/ai-quip/', '')
        t = open(p, encoding='utf-8', errors='ignore').read()
        orig = t
        t = fix_class_validator(t, p)
        t = fix_pagination_imports(t, root)
        t = fix_ids(t)
        if any(rel.startswith(m + '/') or rel.startswith(m) for m in NO_PROFILE):
            t = fix_mapper(t)
        t = fix_save_casts(t)
        t = fix_object_type_fields(t)
        t = fix_enum_casts(t, p)
        if fn.endswith('.resolver.ts'):
            t = fix_resolver_specifics(t, p)
        if t != orig:
            open(p, 'w', encoding='utf-8').write(t)
            changed += 1

print('archivos re-corregidos:', changed)
