import {
  ActionRowBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";

export function buildPartnershipModal() {
  return new ModalBuilder()
    .setCustomId("modal_partnership")
    .setTitle("Partnership Application")
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("member_count")
          .setLabel("How many members do you have in your server?")
          .setStyle(TextInputStyle.Short)
          .setRequired(true),
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("minecraft_note")
          .setLabel("Must have 30+ members if Minecraft related")
          .setStyle(TextInputStyle.Short)
          .setPlaceholder("Type 'acknowledged' to confirm")
          .setRequired(true),
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("server_related")
          .setLabel("What is your server related to?")
          .setStyle(TextInputStyle.Short)
          .setRequired(true),
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("server_topic")
          .setLabel("What is your server topic?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true),
      ),
    );
}

export function buildReportModal() {
  return new ModalBuilder()
    .setCustomId("modal_report")
    .setTitle("Report a Player")
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("ign")
          .setLabel("What is your IGN?")
          .setStyle(TextInputStyle.Short)
          .setRequired(true),
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("reported_user")
          .setLabel("Discord username of the user you are reporting?")
          .setStyle(TextInputStyle.Short)
          .setRequired(true),
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("what_doing")
          .setLabel("What were they doing?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true),
      ),
    );
}

export function buildHelpModal() {
  return new ModalBuilder()
    .setCustomId("modal_help")
    .setTitle("Help Ticket")
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("reason")
          .setLabel("Why did you create this ticket?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true),
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("read_rules")
          .setLabel("Did you read the rules? (Yes/No)")
          .setStyle(TextInputStyle.Short)
          .setPlaceholder("Yes or No")
          .setRequired(true),
      ),
    );
}

export function buildCloseModal() {
  return new ModalBuilder()
    .setCustomId("modal_close")
    .setTitle("Close Ticket")
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("close_reason")
          .setLabel("Reason for closing (optional)")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(false)
          .setPlaceholder("Leave blank if no reason needed"),
      ),
    );
}
