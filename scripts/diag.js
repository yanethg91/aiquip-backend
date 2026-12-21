const ts = require('typescript');
const { before } = require('@nestjs/graphql/dist/plugin');
const cf = ts.readConfigFile('tsconfig.build.json', ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(cf.config, ts.sys, '.');
const opts = { ...parsed.options };
delete opts.incremental;
const program = ts.createProgram({ rootNames: parsed.fileNames, options: opts });
const t = before({}, program);
const emit = program.emit(undefined, ts.sys.writeFile, undefined, true, { before: [t] });
const diags = ts.getPreEmitDiagnostics(program).concat(emit.diagnostics);
let n = 0;
for (const d of diags) {
  if (d.category !== ts.DiagnosticCategory.Error) continue;
  n++;
  const f = d.file ? d.file.fileName.replace(/.*src\//, 'src/') : '';
  const msg = ts.flattenDiagnosticMessageText(d.messageText, '\n');
  if (f.includes('mtp12/mtp12.service') || f.includes('legal-person.service')) {
    const pos = d.file.getLineAndCharacterOfPosition(d.start);
    console.log(`${f}:${pos.line + 1}:${pos.character + 1}\n${msg}\n---`);
  }
}
console.log('TOTAL:', n);
process.exit(0);
