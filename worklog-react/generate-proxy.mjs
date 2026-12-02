import {writeFile} from 'node:fs/promises'
import {generateSource} from 'oazapfts'

const spec = '../worklog-api/target/worklog-api-1.0.json'
const output = './src/services/worklog-service-generated.ts'

const source = await generateSource(spec)
const queryImport = 'import * as QS from "@oazapfts/runtime/query";'
// oazapfts emits this import even when the spec has no query parameters.
const client = /\bQS\./.test(source) ? source : source.replace(`${queryImport}\n`, '')

await writeFile(output, client)
