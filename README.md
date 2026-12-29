[![Raul Neo São Marcos · Arquitetura do Vistoria Events](./architecture.svg)](https://github.com/RaulNeoMarcos/vistoria-events)

**Desenvolvedor Sênior .NET · Arquitetura de Software · Angular e Flutter**

Curitiba, PR · [LinkedIn](https://www.linkedin.com/in/raul-neo-s%C3%A3o-marcos-2897aa55) · [E-mail](mailto:raul.dev.net@gmail.com) · [Dev Nerd](https://devnerd.com.br/)

Há cerca de dez anos, desenvolvo sistemas para o mercado imobiliário na CasaSoft. Participo das decisões de arquitetura, oriento desenvolvedores e trabalho na modernização de aplicações legadas.

Meu foco é o backend em C#. Trabalho com APIs que atendem várias empresas, integração entre serviços por mensageria e atualização de dados em tempo real. Também desenvolvo interfaces web em Angular e aplicativos em Flutter.

## Projetos em destaque

### Chave Viva · SaaS multitenant com aplicativo offline

Desenvolvi uma plataforma para que diferentes imobiliárias gerenciem suas vistorias. Em campo, o vistoriador pode trabalhar no aplicativo Flutter mesmo sem internet. O painel Angular e o aplicativo compartilham uma API em .NET 10. O fluxo acompanha as vistorias de entrada e saída, do preenchimento do checklist à geração do laudo em PDF e à assinatura digital.

**Flutter · Angular · ASP.NET Core · PostgreSQL · Docker**  
[Estudo de arquitetura e decisões técnicas](https://github.com/RaulNeoMarcos/chave-viva-architecture) · Código proprietário.

### [Vistoria Events](https://github.com/RaulNeoMarcos/vistoria-events) · Sistemas distribuídos

O que acontece quando um evento chega duas vezes? Neste laboratório em .NET 10, a API publica no RabbitMQ e o consumidor usa uma gravação condicional no Redis para preservar a primeira conclusão. O teste de integração reproduz o envio duplicado com Docker Compose.

[Ver código](https://github.com/RaulNeoMarcos/vistoria-events/blob/main/Program.cs) · [Executar o cenário](https://github.com/RaulNeoMarcos/vistoria-events#teste-de-integração) · [Acompanhar testes](https://github.com/RaulNeoMarcos/vistoria-events/actions)

### DevNerd Ibovespa · Cotações em tempo real

Neste projeto didático, mostro como enviar atualizações do servidor para uma tela Angular. Um serviço em segundo plano consulta o preço de PETR4 e publica a cotação via SignalR. A tela recebe cada atualização sem precisar consultar a API periodicamente.

[Backend em C#](https://github.com/RaulNeoMarcos/DevNerd.Ibovespa) · [Frontend em Angular](https://github.com/RaulNeoMarcos/devnerd-ibovespa)

### [Simulador B3](https://github.com/RaulNeoMarcos/b3_simulador) · Flutter e Dart

Aplicativo de simulação com dados históricos. O projeto mostra como organizo telas, estado de carregamento e integração com serviços externos no Flutter.

## Tecnologias que utilizo

| Área | Tecnologias |
| --- | --- |
| Backend | C#, ASP.NET Core, Entity Framework Core, Dapper |
| Web e mobile | Angular, TypeScript, Angular Material, Flutter, Dart |
| Bancos de dados e cache | PostgreSQL, SQL Server, Firebird, MongoDB, Redis |
| Mensageria e comunicação em tempo real | RabbitMQ, SignalR |
| Infraestrutura e entrega contínua | Docker, Azure DevOps |

## Outros canais

[YouTube](https://www.youtube.com/channel/UCWuHq24PbSDfoaa6E24nKSw) · [Instagram](https://www.instagram.com/raulneo) · [Twitch](https://www.twitch.tv/raulneomarcos) · [Discord](https://discord.gg/G9GPg5SA75)
