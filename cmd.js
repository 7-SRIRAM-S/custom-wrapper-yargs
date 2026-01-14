const yargs = require('yargs/yargs')
const { hideBin } = require('yargs/helpers')

function cmd(commandName, vars = {}, action) {
  yargs(hideBin(process.argv))
    .command(
      commandName,
      '',
      (yargsBuilder) => {
        for (const [key, value] of Object.entries(vars)) {
          let type = 'string'
          if (typeof value === 'number') {
                type = 'number'
          }
          else if (typeof value === 'boolean') {
               type = 'boolean'
          }

          yargsBuilder.option(key, {
               alias: key,
               type,
               default: value,
               demandOption: true,
               describe: key,
               })
          }
        return yargsBuilder
      },
      action
    )
    .parse()
}

module.exports = cmd
