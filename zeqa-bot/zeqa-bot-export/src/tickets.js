import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  OverwriteType,
  PermissionFlagsBits,
} from "discord.js";
import { SUPPORT_ROLE_ID, TICKET_CATEGORY_ID } from "./constants.js";

const ticketCounters = {
  partnership: 0,
  report: 0,
  help: 0,
};

export async function createTicket(interaction, type, guild) {
  const user = interaction.user;
  ticketCounters[type]++;
  const ticketNumber = String(ticketCounters[type]).padStart(4, "0");
  const channelName = `${type}-${ticketNumber}`;

  const existingChannel = guild.channels.cache.find(
    (ch) =>
      ch.name.startsWith(`${type}-`) &&
      "permissionOverwrites" in ch &&
      ch.permissionOverwrites.cache.has(user.id),
  );

  if (existingChannel) {
    ticketCounters[type]--;
    await interaction.reply({
      content: `You already have an open ticket: <#${existingChannel.id}>`,
      ephemeral: true,
    });
    return;
  }

  const channel = await guild.channels.create({
    name: channelName,
    type: ChannelType.GuildText,
    parent: TICKET_CATEGORY_ID,
    permissionOverwrites: [
      {
        id: guild.roles.everyone.id,
        type: OverwriteType.Role,
        deny: [PermissionFlagsBits.ViewChannel],
      },
      {
        id: user.id,
        type: OverwriteType.Member,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory,
          PermissionFlagsBits.AttachFiles,
        ],
      },
      {
        id: SUPPORT_ROLE_ID,
        type: OverwriteType.Role,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.ManageChannels,
        ],
      },
    ],
  });

  const welcomeContent = buildWelcomeMessage(type, user.id);
  const closeRow = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("btn_close_ticket")
      .setLabel("🔒 Close Ticket")
      .setStyle(ButtonStyle.Danger),
  );

  await channel.send({ content: welcomeContent, components: [closeRow] });

  await interaction.reply({
    content: `Your ticket has been created: <#${channel.id}>`,
    ephemeral: true,
  });
}

function buildWelcomeMessage(type, userId) {
  switch (type) {
    case "partnership":
      return `Welcome <@${userId}>! Please wait for <@&${SUPPORT_ROLE_ID}> to reply. Meanwhile send your server link here.`;
    case "report":
      return `Welcome <@${userId}>! Please wait for <@&${SUPPORT_ROLE_ID}> to reply. Meanwhile upload the proof in this ticket.`;
    case "help":
      return `Welcome <@${userId}>! Please wait for <@&${SUPPORT_ROLE_ID}> to reply.`;
  }
}

export async function closeTicket(interaction, channel, closer) {
  const reason =
    interaction.fields.getTextInputValue("close_reason").trim() || "No reason provided";

  const embed = new EmbedBuilder()
    .setTitle("🔒 Ticket Closed")
    .setDescription(
      `This ticket was closed by <@${closer.id}>.\n**Reason:** ${reason}\n\nThis channel will be deleted in **5 seconds**.`,
    )
    .setColor(0xed4245)
    .setTimestamp();

  await interaction.reply({ embeds: [embed] });

  setTimeout(async () => {
    await channel.delete(`Ticket closed by ${closer.user.tag}: ${reason}`).catch(() => null);
  }, 5000);
}

export function isSupportMember(member) {
  return (
    member.roles.cache.has(SUPPORT_ROLE_ID) ||
    member.permissions.has(PermissionFlagsBits.Administrator)
  );
}
