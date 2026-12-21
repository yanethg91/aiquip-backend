"""Repara resolvers/servicios dañados por las reescrituras de paginación.

Estrategia:
- En cada servicio, el ítem de un método = clase cuyo .fromEntity se aplica a los items.
- Restaurar anotaciones Promise<PaginateOutDto<ItemDto>> y decoradores () => PaginateOutDto.
- Eliminar imports concretos corruptos.
"""
import os
import re

ROOT = 'src/ai-quip'

def find_item_in_block(block):
    m = re.search(r"\(\s*[^)]*?\)\s*\.map\(\s*\(?(\w+)\)?\s*=>\s*(\w+)\.fromEntity\(", block)
    if m:
        return m.group(2)
    m = re.search(r"\[(\w+)\.fromEntity\(", block)
    if m:
        return m.group(1)
    m = re.search(r"(\w+)\.fromEntity\(", block)
    return m.group(1) if m else None

# 1. reparar servicios: anotaciones corruptas -> Promise<PaginateOutDto<Item>>
fixed_services = 0
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.service.ts'): continue
        sp = os.path.join(root, fn)
        t = open(sp, encoding='utf-8', errors='ignore').read()
        orig = t
        # métodos con anotación corrupta de paginate
        for m in re.finditer(r"(async \w+\([\s\S]*?\):\s*)(\w*PaginateOutDto)\s*\{", t):
            header, bad = m.group(1), m.group(2)
            # cuerpo del método hasta el siguiente '\n  async ' o fin
            start = m.end()
            nxt = re.search(r"\n  async |\n\}", t[start:])
            end = start + nxt.start() if nxt else len(t)
            block = t[start:end]
            item = find_item_in_block(block)
            if item:
                t = t.replace(header + bad + " {", header + f"Promise<PaginateOutDto<{item}>> {{", 1)
        # constructions con nombre corrupto -> genérico
        t = re.sub(r"new \w+PaginateOutDto\(", "new PaginateOutDto(", t)
        t = re.sub(r"import \{[^}]*\b\w*PaginateOutDto\b[^}]*\} from '[^']*paginate-out\.dto';\n?", "", t)
        if t != orig:
            open(sp, 'w', encoding='utf-8').write(t)
            fixed_services += 1

# 2. reparar resolvers: decorator + anotación via servicio llamado
fixed_resolvers = 0
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.resolver.ts'): continue
        rp = os.path.join(root, fn)
        t = open(rp, encoding='utf-8', errors='ignore').read()
        orig = t
        # eliminar imports concretos corruptos
        t = re.sub(r"import \{[^}]*\b\w*PaginateOutDto\w*\b[^}]*\} from '[^']*paginate-out\.dto[^']*';\n?", "", t)
        # para cada query con annotate corrupto o genérico, buscar llamada al servicio y derivar item
        for m in re.finditer(r"(@(?:Query|Mutation)\(\(\) => )(?:PaginateOutDto|\w*PaginateOutDto\w*)([^)]*\)\s*async \w+\([\s\S]*?\): ?)(?:PaginateOutDto<(\w+)?>?|\w*PaginateOutDto\w*)\s*\{", t):
            decorator_prefix, mid, existing_item = m.group(1), m.group(2), m.group(3)
            body_start = m.end()
            nxt = re.search(r"\n  @|\n\}", t[body_start:])
            block = t[body_start:body_start + nxt.start()] if nxt else t[body_start:]
            sm = re.search(r"this\.\w+\.(\w+)\(", block)
            item = existing_item
            if not item and sm:
                # buscar el método en servicios del módulo
                for cand_root, cand_dirs, cand_files in os.walk(root):
                    for cf in cand_files:
                        if not cf.endswith('.service.ts'): continue
                        st = open(os.path.join(cand_root, cf), encoding='utf-8', errors='ignore').read()
                        mm = re.search(r"async " + sm.group(1) + r"\([\s\S]*?\): ?Promise<PaginateOutDto<(\w+)>>", st)
                        if mm:
                            item = mm.group(1)
                            break
                    if item: break
            if not item:
                item = find_item_in_block(block)
            if item:
                new_seg = decorator_prefix + "PaginateOutDto" + mid + f"Promise<PaginateOutDto<{item}>> {{"
                t = t.replace(m.group(0), new_seg, 1)
        if t != orig:
            open(rp, 'w', encoding='utf-8').write(t)
            fixed_resolvers += 1

print('servicios reparados:', fixed_services, '| resolvers reparados:', fixed_resolvers)
