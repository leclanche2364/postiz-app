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
    const body = new GeneratorDto();
    body.research = 'hello';
    body.isPicture = true;
    body.format = 'one_short';
    body.tone = 'personal';

    for await (const event of this._agentGraphService.start('hello', body)) {
      console.log(event);
    }
  }
}
