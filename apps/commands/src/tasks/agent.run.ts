import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { AgentGraphService } from '@gitroom/nestjs-libraries/agent/agent.graph.service';

@Injectable()
export class AgentRun {
  constructor(private _agentGraphService: AgentGraphService) {}
  @Command({
    command: 'run:agent',
    describe: 'Run the agent',
  })
  async agentRun() {
    // TODO: Fix this - createGraph method doesn't exist on AgentGraphService
    // console.log(await this._agentGraphService.createGraph('hello', true));
    console.log('Agent run command - method needs to be fixed');
  }
}
