import { resolve } from 'node:path';

import alias from '@rollup/plugin-alias';
import { defineConfig } from 'rollup';
import { dts } from 'rollup-plugin-dts';
import esbuild from 'rollup-plugin-esbuild';
import copy from 'rollup-plugin-copy';

const destinationFolder = 'dist';
const sourceFolder = 'src';
const iconsFolder = `${sourceFolder}/icons`;
const fileFormat = 'es';
const fileName = 'index';
const declarationFile = `${fileName}.d.ts`;
const entryFile = `${fileName}.ts`;
const outputFile = `${fileName}.js`;

const aliasPlugin = alias({
  entries: [
    { find: '#config', replacement: resolve(sourceFolder, 'config') },
    { find: '#helpers', replacement: resolve(sourceFolder, 'utils/helpers') },
    { find: '#types', replacement: resolve(sourceFolder, 'data/types') },
    { find: '#utils', replacement: resolve(sourceFolder, 'utils') },
  ],
});

export default defineConfig([
  {
    external: [
      'chalk',
      'node-notifier',
      'node:child_process',
      'node:os',
      'node:url',
      'node:util',
    ],
    plugins: [
      copy({
        targets: [{ src: iconsFolder, dest: destinationFolder }],
      }),
      aliasPlugin,
      esbuild({ minify: true }),
    ],
    input: `${sourceFolder}/${entryFile}`,
    output: {
      file: `${destinationFolder}/${outputFile}`,
      format: fileFormat,
    },
  },
  {
    plugins: [aliasPlugin, dts()],
    input: `${sourceFolder}/${entryFile}`,
    output: {
      file: `${destinationFolder}/${declarationFile}`,
      format: fileFormat,
    },
  },
]);
