#!/usr/bin/env node

import chalk from 'chalk';
import { Command } from 'commander';


const program = new Command();


program.name("devCli").description("one cli cmd to setup your kuber folder!").version("1.0.0");

program.command("express-app").action(()=>{
    console.log(chalk.green("Generating kubernetes manifest 💪"));
    
})

program.parse();



