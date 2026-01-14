#!/usr/bin/env node
const cmd = require('./cmd') 

cmd(
  'greet',
  { name: '', age: 0 },
  (args) => {
    console.log(`Hello ${args.name}, age ${args.age}`)
  }
)
