npm init -y
npm install --save-dev typescript ts-node @types/node
npx tsc --init            
mkdir src
touch src/index.ts



uncomment :- tsconfig.json
	// File Layout
    "rootDir": "./src",
    "outDir": "./dist",

package.json
"start": "ts-node src/index.ts",