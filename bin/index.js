#!/usr/bin/env node

import chalk from 'chalk';
import { Command } from 'commander';
import inquirer from 'inquirer';
import fs from 'fs';
import path from 'path';
import ora from 'ora';

import generateDeployment from '../templates/deployment.js';
import generateService from '../templates/service.js';
import generateingress from '../templates/ingress.js';

const program = new Command();

program
    .name("devCli")
    .description("one cli cmd to setup your kuber folder!")
    .version("1.0.0");

program
    .command("express-app")
    .description("Generate kubernetes manifest!")
    .action(async () => {

        const userAnswers = await inquirer.prompt([
            {
                type: "input",
                name: "folderName",
                message: "Enter the folder name 🗂️",

                validate(value) {

                    if (!value.trim()) {
                        return "Folder name is required";
                    }

                    if (!/^[a-z0-9-]+$/.test(value)) {
                        return "Use only lowercase letters, numbers and hyphens";
                    }

                    return true;
                }
            },
            {
                type: "input",
                name: "image",
                message: "Enter the image name 🏙️",

                validate(value) {

                    if (!value.trim()) {
                        return "Image name is required";
                    }

                    return true;
                }
            },
            {
                type: "input",
                name: "port",
                message: "Enter the port 🔌",
                default: "3000",

                validate(value) {

                    const port = Number(value);

                    if (Number.isNaN(port)) {
                        return "Port must be a number";
                    }

                    if (port < 1 || port > 65535) {
                        return "Port must be between 1 and 65535";
                    }

                    return true;
                }
            },
            {
                type: "input",
                name: "replicas",
                message: "How many replicas you want 🤓",
                default: "1",

                validate(value) {

                    const replicas = Number(value);

                    if (Number.isNaN(replicas)) {
                        return "Replicas must be a number";
                    }

                    if (replicas < 1) {
                        return "Replicas must be at least 1";
                    }

                    return true;
                }
            },
            {
                type: "confirm",
                name: "services",
                message: "Do u want a service.yml file as well 🫣"
            },
            {
                type: "confirm",
                name: "ingress",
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
        ]);

        const appName = userAnswers.folderName;
        const image = userAnswers.image;
        const port = Number(userAnswers.port);
        const replicas = Number(userAnswers.replicas);
        const serviceType = userAnswers.serviceType;

        const spinner = ora(
            "Generating Kubernetes manifests..."
        ).start();

        try {

            if (fs.existsSync(appName)) {

                spinner.fail(
                    `Folder "${appName}" already exists ❌`
                );

                process.exit(1);
            }

            spinner.text = "Creating k8s directory...";

            fs.mkdirSync(
                path.join(appName, 'k8s'),
                { recursive: true }
            );

            spinner.text = "Generating deployment manifest...";

            const templateDeployment =
                generateDeployment({
                    appName,
                    image,
                    port,
                    replicas
                });

            fs.writeFileSync(
                `${appName}/k8s/deployment.yml`,
                templateDeployment
            );

            if (userAnswers.ingress) {

                spinner.text = "Generating ingress manifest...";

                const templateIngress =
                    generateingress({
                        appName
                    });

                fs.writeFileSync(
                    `${appName}/k8s/ingress.yml`,
                    templateIngress
                );
            }

            if (userAnswers.services) {

                spinner.text = "Generating service manifest...";

                const templateService =
                    generateService({
                        appName,
                        port,
                        serviceType
                    });

                fs.writeFileSync(
                    `${appName}/k8s/service.yml`,
                    templateService
                );
            }

            spinner.succeed(
                "Kubernetes manifests generated successfully 🚀"
            );

            console.log(
                chalk.green(
                    "Kuber setup completed ✅"
                )
            );

        } catch (error) {

            spinner.fail(
                "Failed to generate manifests ❌"
            );

            console.error(error);
        }
    });

program.parse();