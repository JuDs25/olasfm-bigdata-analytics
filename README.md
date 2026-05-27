# UTILIZAÇÃO DE METODOLOGIAS DE BIG DATA ANALYTICS PARA DESENVOLVIMENTO DE UMA APLICAÇÃO WEB DE ANÁLISE DE RECOMPRA, RETENÇÃO E PROPENSÃO DE COMPRA

## Projeto Integrador - FATEC

Projeto voltado à análise de recompra, retenção e propensão de compra utilizando Data Warehouse, Analytics, análise estatística e Machine Learning para apoio à tomada de decisão estratégica.

---

## Problema de Negócio

O projeto busca compreender quais fatores influenciam a recompra e retenção dos clientes, permitindo identificar o impacto de produtos, canais, parceiros e campanhas promocionais na realização da segunda compra e no aumento do LTV (Lifetime Value).

---

## Base de Dados

Os dados utilizados são provenientes de um ambiente corporativo de Data Warehouse em PostgreSQL hospedado na AWS RDS, contendo informações relacionadas a:

* clientes;
* pedidos;
* produtos;
* categorias;
* parceiros;
* canais de venda;
* campanhas promocionais;
* investimentos em marketing;
* comportamento de compra.

Para fins acadêmicos e de segurança da informação, foi utilizada uma base anonimizada.

---

## Tecnologias Utilizadas

* PostgreSQL
* SQL / PLpgSQL
* AWS RDS
* Python
* HTML, CSS e JavaScript
* API REST
* Views Materializadas
* Visual Studio Code
* Machine Learning

---

## Metodologias Aplicadas

* CRISP-DM
* KDD
* Scrum
* Kanban
* DataOps
* Big Data Analytics

---

## Pipeline de Dados

Coleta → Transformação → Data Warehouse → Camada Analytics → Modelagem Preditiva → Aplicação Web → Visualização e Apoio à Decisão

---

## Principais Indicadores

* Taxa de recompra
* Taxa de retenção
* Ticket médio
* Tempo médio entre compras
* LTV (Lifetime Value)
* Propensão de compra

---

## Estrutura do Projeto

* `/dashboard` → imagens do dashboards
* `/data` → base anonimizada em csv
* `/python` → notebooks e modelos preditivos (a ser preenchido até o final do período mencionado abaixo)
* `/webapp` → interface web
* `/docs` → documentação do projeto

---

## Resultados Esperados

* Identificação de padrões relacionados à recompra e retenção;
* Apoio à tomada de decisão baseada em dados;
* Identificação de produtos e canais com maior impacto na recompra;
* Melhor direcionamento de campanhas promocionais;
* Crescimento do ticket médio e do LTV;
* Maior eficiência em ações de relacionamento e retenção de clientes.

---

## Insights do Projeto

O projeto busca transformar dados históricos em informações estratégicas para apoio à tomada de decisão, utilizando análises analíticas e preditivas para identificação de padrões de comportamento de compra, recompra e retenção dos clientes.

---

## Status do Projeto

Projeto em desenvolvimento.

As próximas etapas contemplam:

* integração via API REST;
* desenvolvimento completo do back-end;
* integração do modelo preditivo à aplicação web;
* aplicação e comparação de algoritmos de Machine Learning, como Regressão Logística, Árvore de Decisão e Random Forest;
* exibição dos clientes recomendados, probabilidade de compra, canal indicado e faturamento estimado na interface web;
* automatização futura do fluxo entre Data Warehouse, modelo preditivo e aplicação web.

Previsão de conclusão: Junho/2026.

---

## Segurança dos Dados

Por questões de segurança da informação e confidencialidade corporativa, o repositório não disponibiliza acesso direto ao ambiente PostgreSQL utilizado no projeto.

O acesso ao banco de dados encontra-se protegido por autenticação, SSL e regras de segurança da AWS RDS, permitindo conexão apenas por usuários e IPs autorizados.

Além disso, informações relacionadas às regras de negócio internas, procedures corporativas, views analíticas completas e estruturas sensíveis do Data Warehouse não foram disponibilizadas publicamente.

---

## Como Executar

1. Clonar o repositório;
2. Instalar as dependências do projeto;
3. Executar os notebooks Python para análise e modelagem preditiva;
4. Executar a aplicação web localmente;
5. Visualizar dashboards e resultados analíticos.

