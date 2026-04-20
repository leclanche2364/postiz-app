import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { AgentGraphService } from '@gitroom/nestjs-libraries/agent/agent.graph.service';
import { GeneratorDto } from '@gitroom/nestjs-libraries/dtos/generator/generator.dto';

@Injectable()
export class AgentRun {
  constructor(private _agentGraphService: AgentGraphService) {}
  @Command({
    command: 'run:agent',
    describe: 'Run the agent',
  })
  async agentRun() {
    const body: GeneratorDto = {
      research: 'Latest trends in artificial intelligence and machine learning',
      isPicture: false,
      format: 'one_short',
      tone: 'personal',
    };

    const stream = this._agentGraphService.start('hello', body);
    for await (const event of stream) {
      console.log(event);
    }
  }
}
