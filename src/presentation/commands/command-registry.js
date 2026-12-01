import { handleStart } from './start-command.js';
import { handleWeather } from './weather-command.js';
import { handleConvert } from './convert-command.js';

export const commandRegistry = [
  {
    command: 'start',
    description: 'Показать приветствие и команды',
    handler: handleStart
  },
  {
    command: 'weather',
    description: 'Узнать погоду в городе',
    handler: handleWeather
  },
  {
    command: 'convert',
    description: 'Конвертировать валюту в доллары США',
    handler: handleConvert
  }
];
