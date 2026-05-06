const fs = require('fs');
const path = require('path');

const INPUT_PATH = path.join(__dirname, 'resource', 'estudiantes_calificaciones.csv');
const OUTPUT_PATH = path.join(__dirname, 'resource', 'estudiantes_limpios.csv');

function normalizeName(value) {
  if (!value) return '';

  return value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function normalizeGrade(value) {
  if (!value) return 0;

  const parsed = Number.parseFloat(
    value.toString().replace(/"/g, '').replace(',', '.').trim()
  );

  return Number.isNaN(parsed) ? 0 : parsed;
}

function normalizeDate(value) {
  if (!value) return '';

  const clean = value.trim().replace(/\//g, '-');

  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    return clean;
  }

  const parts = clean.split('-');
  if (parts.length !== 3) {
    return clean;
  }

  const [first, second, third] = parts;
  if (first.length > 2) {
    return clean;
  }

  const day = first.padStart(2, '0');
  const month = second.padStart(2, '0');
  const year = third.length === 2 ? `20${third}` : third;

  return `${year}-${month}-${day}`;
}

function parseCsvLine(line) {
  const values = [];
  let current = '';
  let insideQuotes = false;

  for (const character of line) {
    if (character === '"') {
      insideQuotes = !insideQuotes;
      continue;
    }

    if (character === ',' && !insideQuotes) {
      values.push(current);
      current = '';
      continue;
    }

    current += character;
  }

  values.push(current);
  return values;
}

function readSourceFile() {
  if (!fs.existsSync(INPUT_PATH)) {
    throw new Error(`No se encuentra el archivo de entrada: ${INPUT_PATH}`);
  }

  return fs
    .readFileSync(INPUT_PATH, 'utf-8')
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter(Boolean);
}

function transformRow(columns) {
  const grades = columns.slice(3, 8).map(normalizeGrade);
  const average = (grades.reduce((total, grade) => total + grade, 0) / grades.length).toFixed(1);

  return [
    columns[0].replace(/[\.\s]/g, ''),
    normalizeName(columns[1]),
    normalizeName(columns[2]),
    ...grades.map((grade) => grade.toFixed(1)),
    average,
    columns[9]?.trim() || 'Sin observaciones',
    normalizeDate(columns[10]),
  ];
}

function buildOutput(lines) {
  const [headerLine, ...dataLines] = lines;
  const outputRows = [headerLine];

  for (const line of dataLines) {
    const columns = parseCsvLine(line);
    const transformedRow = transformRow(columns);
    outputRows.push(transformedRow.join(','));
  }

  return outputRows.join('\n');
}

function runETL() {
  console.log('Iniciando proceso ETL...');

  try {
    const lines = readSourceFile();
    const content = buildOutput(lines);

    fs.writeFileSync(OUTPUT_PATH, content, 'utf-8');
    console.log('ETL finalizado con exito. Archivo generado:', OUTPUT_PATH);
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Error no controlado';
    console.error('Fallo el proceso ETL:', detail);
  }
}

runETL();
