import { REST, Routes, SlashCommandBuilder } from "discord.js";
import { config } from "./config.js";

const { token, clientId } = config;

const commands = [
  new SlashCommandBuilder()
    .setName("setup")
    .setDescription("Set up the ticket panel")
    .setDefaultMemberPermissions("8")
    .toJSON(),
];

const rest = new REST({ version: "10" }).setToken(token);

console.log("Registering slash commands...");
await rest.put(Routes.applicationCommands(clientId), { body: commands });
console.log("Slash commands registered successfully!");
