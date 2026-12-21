/**
 * Compilador del backend aiQuip con el AST plugin de @nestjs/graphql.
 * Aplica el transformer oficial (ModelClassVisitor) a los archivos .entity.ts,
 * .input.ts, .args.ts, .model.ts para resolver tipos genéricos/implícitos
 * (@Field sin typeFn, generics de PaginateOutDto, etc.).
 *
 * Uso: node scripts/build-with-plugin.js
 */
const ts = require('typescript');
const { before } = require('@nestjs/graphql/dist/plugin');

const configPath = ts.findConfigFile(process.cwd(), ts.sys.fileExists, 'tsconfig.build.json');
const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, process.cwd());
delete parsed.options.incremental;

if (parsed.errors && parsed.errors.length) {
  parsed.errors.forEach((e) => console.error('CONFIG:', e.messageText));
}

const program = ts.createProgram({
  rootNames: parsed.fileNames,
  options: parsed.options,
  projectReferences: parsed.projectReferences,
});

const transformers = {
  before: [
    before(
      {
        typeFileNameSuffix: ['.input.ts', '.args.ts', '.entity.ts', '.model.ts', '.dto.ts'],
      },
      program,
    ),
  ],
};

console.log('Compilando', parsed.fileNames.length, 'archivos con plugin @nestjs/graphql...');
const emitResult = program.emit(undefined, ts.sys.writeFile, undefined, false, transformers);

const diagnostics = ts.getPreEmitDiagnostics(program).concat(emitResult.diagnostics);
let errCount = 0;
for (const d of diagnostics) {
  if (d.category !== ts.DiagnosticCategory.Error) continue;
  errCount++;
  if (errCount <= 40) {
    let where = '';
    if (d.file && d.start !== undefined) {
      const pos = d.file.getLineAndCharacterOfPosition(d.start);
      where = `${d.file.fileName.replace(process.cwd() + '/', '')}:${pos.line + 1}:${pos.character + 1}`;
    }
    console.error(`ERROR ${where} ${ts.flattenDiagnosticMessageText(d.messageText, '\n').split('\n')[0]}`);
  }
}
console.log(`Completado: ${errCount} errores TypeScript.`);
process.exit(errCount > 0 ? 1 : 0);
