import {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Events,
} from "discord.js";
import { config } from "./config.js";
import { buildPartnershipModal, buildReportModal, buildHelpModal, buildCloseModal } from "./modals.js";
import { createTicket, closeTicket, isSupportMember } from "./tickets.js";

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once(Events.ClientReady, (c) => {
  console.log(`✅ Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      await handleCommand(interaction);
    } else if (interaction.isButton()) {
      await handleButton(interaction);
    } else if (interaction.isModalSubmit()) {
      await handleModal(interaction);
    }
  } catch (err) {
    console.error("Interaction error:", err);
    const msg = { content: "Something went wrong. Please try again.", ephemeral: true };
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(msg).catch(() => null);
    } else {
      await interaction.reply(msg).catch(() => null);
    }
  }
});

async function handleCommand(interaction) {
  if (interaction.commandName !== "setup") return;

  const embed = new EmbedBuilder()
    .setTitle("🎫 Support Center")
    .setDescription(
      "Welcome! Please select a category below to open a ticket.\n\n" +
      "**Partnership** — Apply to partner with our server\n" +
      "**Report** — Report a player breaking the rules\n" +
      "**Help** — Get support from our team",
    )
    .setColor(0x5865f2)
    .setFooter({ text: "Only one ticket per category at a time" });

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("btn_partnership")
      .setLabel("Partnership")
      .setStyle(ButtonStyle.Primary),
    new ButtonBuilder()
      .setCustomId("btn_report")
      .setLabel("Report")
      .setStyle(ButtonStyle.Primary),
    new ButtonBuilder()
      .setCustomId("btn_help")
      .setLabel("Help")
      .setStyle(ButtonStyle.Primary),
  );

  await interaction.reply({ embeds: [embed], components: [row] });
}

async function handleButton(interaction) {
  const id = interaction.customId;

  if (id === "btn_partnership") {
    await interaction.showModal(buildPartnershipModal());
  } else if (id === "btn_report") {
    await interaction.showModal(buildReportModal());
  } else if (id === "btn_help") {
    await interaction.showModal(buildHelpModal());
  } else if (id === "btn_close_ticket") {
    const guild = interaction.guild;
    if (!guild) {
      await interaction.reply({ content: "This can only be used in a server.", ephemeral: true });
      return;
    }
    const guildMember = guild.members.cache.get(interaction.user.id);
    if (!guildMember || !isSupportMember(guildMember)) {
      await interaction.reply({
        content: "Only support staff can close tickets.",
        ephemeral: true,
      });
      return;
    }
    await interaction.showModal(buildCloseModal());
  }
}

async function handleModal(interaction) {
  const { guild, channel } = interaction;
  if (!guild) {
    await interaction.reply({ content: "This can only be used in a server.", ephemeral: true });
    return;
  }

  const id = interaction.customId;

  if (id === "modal_partnership") {
    await createTicket(interaction, "partnership", guild);
  } else if (id === "modal_report") {
    await createTicket(interaction, "report", guild);
  } else if (id === "modal_help") {
    await createTicket(interaction, "help", guild);
  } else if (id === "modal_close") {
    if (!channel || !channel.isTextBased() || !("guild" in channel)) {
      await interaction.reply({ content: "Cannot close this channel.", ephemeral: true });
      return;
    }
    const guildMember = guild.members.cache.get(interaction.user.id);
    if (!guildMember || !isSupportMember(guildMember)) {
      await interaction.reply({
        content: "Only support staff can close tickets.",
        ephemeral: true,
      });
      return;
    }
    await closeTicket(interaction, channel, guildMember);
  }
}

client.login(config.token);
