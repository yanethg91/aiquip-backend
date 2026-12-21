"""Reparación 2: tokens arbitrarios corruptos en resolvers (sin 'PaginateOutDto' en el nombre).

Para cada @Query/@Mutation cuyo tipo de salida NO sea PaginateOutDto<...>,
deriva el ítem desde el método del servicio y restaura decorator + anotación.
"""
import os
import re

ROOT = 'src/ai-quip'

def find_item_in_service(module_root, smethod):
    for cand_root, cand_dirs, cand_files in os.walk(module_root):
        for cf in cand_files:
            if not cf.endswith('.service.ts'):
                continue
            st = open(os.path.join(cand_root, cf), encoding='utf-8', errors='ignore').read()
            mm = re.search(r"async " + re.escape(smethod) + r"\([\s\S]*?\): ?Promise<PaginateOutDto<(\w+)>>", st)
            if mm:
                return mm.group(1)
    return None

fixed = 0
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.resolver.ts'): continue
        rp = os.path.join(root, fn)
        t = open(rp, encoding='utf-8', errors='ignore').read()
        orig = t
        # métodos Query/Mutation completos
        for m in re.finditer(r"@Query\(\(\) => ([^)]+)\)[^\n]*\n(\s*async \w+\([\s\S]*?\): )([A-Za-z0-9_<>\[\], ]+?)\s*\{", t):
            dec_type, mid, ret = m.group(1).strip(), m.group(2), m.group(3).strip()
            if dec_type == 'PaginateOutDto' and ret.startswith('PaginateOutDto<'):
                continue
            block_start = m.end()
            nxt = re.search(r"\n  @|\n\}", t[block_start:])
            block = t[block_start:block_start + nxt.start()] if nxt else t[block_start:]
            sm = re.search(r"this\.\w+\.(\w+)\(", block)
            if not sm:
                continue
            item = find_item_in_service(root, sm.group(1))
            if not item:
                # intento por nombre del token: Mtp12Normsn -> Mtp12Dto no derivable; usar DTO del servicio con PaginateOutDto en el módulo
                continue
            new_dec = f"@Query(() => PaginateOutDto)"
            new_ret = f"Promise<PaginateOutDto<{item}>>"
            old_seg = m.group(0)
            new_seg = new_dec + t[m.start(2):m.start(3)] + new_ret + " {"
            t = t.replace(old_seg, new_seg, 1)
        if t != orig:
            open(rp, 'w', encoding='utf-8').write(t)
            fixed += 1

print('resolvers reparados v2:', fixed)
