import { ARTICLES } from './dummydata/articles';
import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';


@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  
  @Get('/api/articles/:id')
  getArticleById(@Param('id') id: string): any {
    console.log('Requested article id:', id); 
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    return ARTICLES.find((article) => article._id === id);
  }

  @Get('/api/articles')
  getArticles(): any[] { 
    return ARTICLES; 
  }
}
