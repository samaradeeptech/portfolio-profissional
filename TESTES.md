# Relatório de verificação — versão interativa

Data: 15/12/2026.

## Verificações executadas

| Verificação | Resultado |
| --- | --- |
| Sintaxe de JavaScript | Aprovada |
| Estrutura HTML, sete seções, IDs, cabeçalhos e âncoras | Aprovada |
| Explorador de perfil: quatro áreas com links corretos e controles acessíveis | Estrutura e lógica aprovadas |
| Seleção por clique, teclado (setas, Home), foco e estado da aba | Aprovada em DOM simulado |
| Três cartões de projeto com detalhes expansíveis nativos | Estrutura validada; interação visual ainda pendente |
| Três projetos acadêmicos sem links publicados e sem ilustrações fictícias | Aprovada |
| Quatro anos de conquistas; links de PDF condicionados a arquivos cadastrados | Lógica aprovada em DOM simulado |
| Documentos PDF: links para visualizar e baixar, rejeição de caminhos inválidos e outros formatos | Lógica aprovada em DOM simulado |
| Projetos individuais: seção oculta sem conteúdo; exibição com projeto cadastrado | Aprovada em DOM simulado |
| Imagens reais autorizadas: sucesso/falha de carregamento | Aprovada em DOM simulado |
| Cópia de e-mail e feedback de falha | Aprovada em DOM simulado |
| Indicador de progresso de leitura, menu, retorno de foco e seção atual | Aprovada em DOM simulado |
| Contatos profissionais e frase pessoal | Preservados |
| Quatro currículos PDF: disponibilidade das 8h às 18h, segunda a sexta-feira, Betim/MG, preferência pelo Centro | Aprovada |
| Comparação do texto dos quatro currículos anteriores | A única alteração foi disponibilidade/local de trabalho |
| Revisão visual dos quatro currículos em PDF | Aprovada; todos com uma página A4 |
| Servidor HTTP local: HTML, CSS, JS, favicon e quatro PDFs com resposta 200, bytes conferidos | Aprovada |
| Regras CSS de responsividade, foco e movimento reduzido | Verificação estática aprovada |
| Publicação externa | Não realizada |

## Limite da verificação

O ambiente não dispõe de um navegador local funcional; o navegador remoto
não conseguiu acessar o servidor local na tentativa anterior. Portanto a
renderização e interação real do portfólio em navegadores e tamanhos de tela
ainda dependem de revisão manual. Testes de código e DOM simulado não
substituem a auditoria real de usabilidade, compatibilidade e acessibilidade.

Nenhum certificado foi disponibilizado nesta entrega, pois os PDFs de
certificados e medalhas ainda precisam ser fornecidos pela autora.

## Roteiro manual em um notebook ou celular

Execute o portfólio conforme o README. Abra as ferramentas de desenvolvedor
do navegador (F12) e use o modo responsivo para testar 1440 × 900, 1024 × 768,
768 × 1024, 390 × 844 e 320 × 700.

- [ ] Verificar ausência de rolagem horizontal, sobreposição ou texto cortado.
- [ ] Usar os quatro controles do explorador de perfil e confirmar que o
      conteúdo e o currículo mudam corretamente.
- [ ] Navegar entre perfis por Tab, setas, Home e End; observar foco e seleção.
- [ ] Expandir e recolher os detalhes de cada projeto com mouse e teclado.
- [ ] Confirmar que os links acadêmicos estão desativados e não há imagens
      de demonstração fictícias nem seções vazias de projetos individuais.
- [ ] Testar as sete seções, o menu móvel, Escape e Voltar ao início.
- [ ] Conferir o indicador de leitura durante a rolagem.
- [ ] Copiar o e-mail profissional, se o botão estiver disponível, e verificar
      se o endereço copiado está correto.
- [ ] Baixar os quatro currículos e ler disponibilidade e local de trabalho.
- [ ] Cadastrar um PDF real e autorizado na pasta de conquistas conforme
      o README; testar Ver PDF e Baixar; repetir para os outros certificados.
- [ ] Verificar o foco visível, o link Ir ao conteúdo e a preferência de
      movimento reduzido.
- [ ] Conferir se o console do navegador está sem erros e se não há caminhos
      locais inexistentes.
- [ ] Revisar os documentos, os dados pessoais e a autorização de coautores
      antes da publicação.
