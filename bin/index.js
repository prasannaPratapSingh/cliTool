#!/usr/bin/env node

import chalk from 'chalk';
import { Command } from 'commander';
import inquirer from 'inquirer';
import fs from 'fs';
import path from 'path';



const program = new Command();


program.name("devCli").description("one cli cmd to setup your kuber folder!").version("1.0.0");


program.command("express-app").description("Generate kubernetes manifest!")
    .action(async () => {
        const userAnswers = await inquirer.prompt([
            {
                type: "input",
                name: "folderName",
                message: "Enter the folder name 🗂️"
            }
        ])

        const folderName = userAnswers.folderName;

        console.warn(chalk.red("folder name: " + folderName))

        fs.mkdirSync(path.join(folderName, 'k8s'), { recursive: true });

        console.log(chalk.yellow(`Folder "${folderName}" created successfully 🚀`));

    })

program.parse();



