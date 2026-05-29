#!/usr/bin/env node

import chalk from 'chalk';
import { Command } from 'commander';
import inquirer from 'inquirer';
import fs from 'fs';
import path from 'path';
import generateDeployment from '../templates/deployment.js';
import generateService from '../templates/service.js';
import generateingress from '../templates/ingress.js';





const program = new Command();


program.name("devCli").description("one cli cmd to setup your kuber folder!").version("1.0.0");


program.command("express-app").description("Generate kubernetes manifest!")
    .action(async () => {
        const userAnswers = await inquirer.prompt([
            {
                type: "input",
                name: "folderName",
                message: "Enter the folder name 🗂️"
            },
            {
                type: "input",
                name: "image",
                message: "Enter the image name 🏙️"
            },
            {
                type: "input",
                name: "port",
                message: "Enter the port 🔌"
            },
            {
                type: "input",
                name: "replicas",
                message: "How many replicas you want 🤓"
            },
            {
                type: "confirm",
                name: "services",
                message: "Do u want a service.yml file as well 🫣"
            },
            {
                type: "confirm",
                name: "imgress",
                message: "Do u want a ingress.yml file as well 🤔"
            },
            {
                type: "rawlist",
                name: "serviceType",
                message: "Choose service type",
                choices: [
                    "ClusterIP",
                    "NodePort",
                    "LoadBalancer"
                ]
            }
        ])

        const appName = userAnswers.folderName;
        const image = userAnswers.image;
        const port = userAnswers.port;
        const replicas = userAnswers.replicas;
        const serviceType = userAnswers.serviceType;

        console.log(userAnswers);
        

        // sabse pehle folder bana do...

        fs.mkdirSync(path.join(appName, 'k8s'), { recursive: true });

        // ab template fxn's ko call kro

        const templateDeployment = generateDeployment({ appName, image, port, replicas });

        console.log(templateDeployment);
        

        fs.writeFileSync(appName + '/k8s/deployment.yml', templateDeployment);


        if (userAnswers.ingress) {
            const templateIngress = generateingress({ appName });

            fs.writeFileSync(appName + '/k8s/ingress.yml', templateIngress);
        }


        if (userAnswers.services) {
            const templateService = generateService({ appName, port, serviceType });

            fs.writeFileSync(appName + '/k8s/service.yml', templateService);
        }

        console.log(chalk.green("Kuber setup completed ✅"))

    })

program.parse();



