# SME - Orçamento Visualização

Visualização interativa do Orçamento da Secretaria Municipal de Educação (SME) da Prefeitura de São Paulo. O projeto utiliza gráficos no formato *Treemap* desenvolvidos em D3.js para detalhar a distribuição e aplicação das verbas educacionais.

---

## 🛠️ Desenvolvimento Local

Este projeto foi modernizado e utiliza o **Vite** como servidor de desenvolvimento e ferramenta de empacotamento, sendo totalmente compatível com versões atuais do Node.js (v20+).

### Pré-requisitos
* **Node.js**: Versão 20.x ou superior recomendada.
* **npm**: Versão 10.x ou superior.

### Como executar o projeto

1. **Instale as dependências** (utilizando a flag para omitir pacotes opcionais/antigos que possam causar conflitos no ambiente Linux/WSL):
   ```bash
   npm install --omit=optional

```

2. **Inicie o servidor de desenvolvimento**:
```bash
npm start

```


O Vite compilará os módulos e disponibilizará a aplicação localmente. Abra o navegador no endereço indicado no terminal (geralmente `http://localhost:5173`).

---

## 📦 Scripts Disponíveis

* `npm start`: Inicia o servidor local com *Hot Module Replacement* (HMR) ultra-rápido.
* `npm run build`: Compila e gera uma versão otimizada para produção dentro da pasta `/dist`.
* `npm run deploy`: Realiza o build de produção e faz a publicação automática no GitHub Pages através do pacote `gh-pages`.
* `npm test`: Executa a suíte de testes automatizados de forma rápida através do **Vitest**.
* `npm run text:export`: Executa o script local para exportar textos do projeto.
* `npm run text:import`: Executa o script local para importar atualizações de textos.

---

## 🔗 Referências Técnicas

A estrutura gráfica de blocos proporcionais desta aplicação foi inspirada e baseada nos seguintes estudos e implementações de *Treemaps*:

* [Zoomable Treemap Concept (ganeshv)](http://bl.ocks.org/ganeshv/6a8e9ada3ab7f2d88022)
* [Mike Bostock’s Zoomable Treemaps](https://bost.ocks.org/mike/treemap/)
* [D3.js Treemap Documentation Examples](https://bl.ocks.org/mbostock/4063423)

---

## 📋 TODO / Próximos Passos

* [ ] Implementar integração com o Google Analytics (GA).
* [ ] Adicionar links de Introdução & Conclusão diretamente no menu lateral mapeado dinamicamente.

```

### O que mudou e por que é importante salvar:
1. **Remoção do `run-script`**: Os comandos antigos usavam `npm run-script build`. Nos padrões modernos do npm, basta usar o atalho direto `npm run build` ou `npm start`.
2. **Documentação do WSL/Ubuntu**: Adicionar a instrução `--omit=optional` poupa dores de cabeça para futuros desenvolvedores que clonarem o repositório dentro de ambientes Linux baseados em WSL.
3. **Atualização da Porta Padrão**: O README antigo deixava implícito o uso da porta antiga, enquanto o Vite usa a `5173`. Agora está explícito.

```