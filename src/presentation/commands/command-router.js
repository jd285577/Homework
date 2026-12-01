import { handleUnknown } from './unknown-command.js';
import { commandRegistry } from './command-registry.js';

const commands = new Map(
  commandRegistry.map(({ command, handler }) => [`/${command}`, handler])
);

export async function routeCommand(chatId, text) {
  const [rawCommand, ...argumentParts] = text.trim().split(/\s+/);
  const command = rawCommand.split('@')[0];
  const args = argumentParts.join(' ');

  const handler = commands.get(command);
  if (handler) await handler(chatId, args);
  else await handleUnknown(chatId);
}
