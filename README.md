# Portfólio profissional — Samara Moreira

Versão interativa em HTML, CSS e JavaScript puro. Não há frameworks, fontes
externas, gerenciador de pacotes ou etapa de compilação. Disponibilidade de
8h às 18h, de segunda a sexta-feira, em Betim/MG, preferencialmente no Centro
de Betim. Os quatro currículos têm a mesma informação de disponibilidade.

Este pacote não publica o portfólio ou os sistemas acadêmicos. Todos os links
acadêmicos continuam desativados até validação e autorização.

## 1. Executar localmente no PowerShell

Extraia o ZIP, abra o PowerShell dentro da pasta `Portfolio-Samara` que contém
`index.html` e execute:

```powershell
Start-Process .\index.html
```

Para testar com um servidor HTTP local (requer Python 3):

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Se `py` não for reconhecido, experimente `python -m http.server 8000 --bind 127.0.0.1`.
Abra `http://127.0.0.1:8000` no navegador. Pressione Ctrl+C para encerrar o servidor.

## 2. Estrutura dos arquivos

```text
Portfolio-Samara/
├── index.html
├── style.css
├── script.js                 # Configuração de projetos, conquistas e interações
├── README.md
├── TESTES.md
└── assets/
    ├── favicon.png
    ├── curriculos/           # Tecnologia, Administrativo, Logística e Generalista (PcD)
    ├── projetos/
    │   ├── ecopoint/
    │   ├── hypermarketing/
    │   ├── vitamed/
    │   └── individuais/
    └── conquistas/           # Certificados e medalhas em PDF
```

O recrutador pode selecionar uma área no explorador de perfil e baixar o
currículo correspondente; os quatro PDFs também estão na seção Currículos.
Os cartões de projetos oferecem detalhes expansíveis com teclado ou mouse.
Há indicador de leitura e, quando o navegador permite, cópia do e-mail em um
clique. Não há dependência externa obrigatória.

## 3. Personalizar textos e cores

- As informações profissionais estão em `index.html`. Para abrir no editor
  padrão do Windows, use `notepad .\index.html`.
- As cores estão nas variáveis do topo de `style.css`. Preserve o contraste
  e o foco visível dos controles.
- Os PDFs estão em `assets/curriculos/`. Se mudar os nomes, atualize todos
  os links de download correspondentes no HTML, tanto no perfil interativo
  quanto na seção Currículos.
- A disponibilidade foi atualizada nos quatro PDFs. Se mudar de novo,
  lembre-se de atualizar também as duas ocorrências no HTML (início e contato).

## 4. Acrescentar certificados e medalhas em PDF

A seção Conquistas apresenta os reconhecimentos existentes, sem imagens
fictícias e sem botões de exemplo. Quando houver documentos:

1. Revise os PDFs para retirar dados que não devam ser públicos (por exemplo,
   CPF, identificadores internos, QR codes e informações de terceiros).
2. Copie os arquivos para `assets/conquistas/`. Utilize nomes simples, como
   `xadrez-2025.pdf` e `feira-ciencias-2023.pdf`.
3. Abra `script.js` e localize `achievementDocuments`, dentro de
   `portfolioConfig`. Insira os PDFs nos anos correspondentes.

Exemplo de configuração (nomes fictícios a substituir pelos arquivos reais):

```javascript
achievementDocuments: {
  '2026': [],
  '2025': [
    { label: 'Medalha de xadrez - 2025', url: 'assets/conquistas/xadrez-2025.pdf' }
  ],
  '2024': [],
  '2023': [
    { label: 'Certificado Feira de Ciências', url: 'assets/conquistas/feira-ciencias-2023.pdf' }
  ]
},
```

É possível adicionar vários documentos por ano, separados por vírgulas.
Os botões **Ver PDF** (nova aba) e **Baixar** aparecem automaticamente para
cada documento configurado. Por segurança, são aceitos apenas caminhos
relativos dentro de `assets/conquistas/` terminados em `.pdf`. Mantenha o ano
e o nome do arquivo exatamente iguais aos do código. A configuração não
verifica se o arquivo realmente existe; confira abrindo os dois botões.
Com a lista de um ano vazia, o site mostra a conquista, sem controles
inativos ou espaços reservados. Para um novo ano, adicione o item na linha
do tempo do HTML e a chave correspondente no objeto de configuração.

## 5. Inserir os links dos projetos após validação

No início de `script.js`, encontre `portfolioConfig.academicProjects`.
Todos os projetos continuam com `publicationAuthorized: false` e URLs vazias.
Só altere essa configuração quando houver autorização para compartilhar.
Exemplo ilustrativo, não copie os endereços fictícios como reais:

```javascript
ecopoint: {
  publicationAuthorized: true,
  systemUrl: 'https://exemplo.com/ecopoint',
  repositoryUrl: 'https://github.com/usuario/repositorio',
  images: [
    {
      src: 'assets/projetos/ecopoint/demo.webp',
      alt: 'Descrição objetiva da imagem real',
      caption: 'Demonstração autorizada'
    }
  ],
  documentation: [
    { label: 'Documentação técnica', url: 'assets/projetos/ecopoint/documentacao.pdf' }
  ]
}
```

Use URLs HTTP/HTTPS completas para sistemas e repositórios (prefira HTTPS).
Imagens e documentação também aceitam caminhos relativos dentro de
`assets/`. Apenas imagens reais carregadas aparecem no cartão expandido.
Se não houver um endereço válido do sistema, permanece
**Publicação em breve**. Nenhuma imagem de interface fictícia é exibida.
Não inclua dados privados, mesmo quando a flag estiver como falsa:
arquivos de um site estático e dados de JavaScript podem ser acessados
diretamente por visitantes.

## 6. Adicionar projetos individuais

A seção de projetos individuais fica oculta enquanto não houver projetos
reais registrados. Em `portfolioConfig.individualProjects`, adicione
somente dados verificados:

```javascript
individualProjects: [
  {
    visible: true,
    title: 'Nome real do projeto',
    problem: 'Problema abordado',
    solution: 'Solução implementada',
    contribution: 'Minha contribuição individual',
    technologies: ['Tecnologia usada'],
    publicationAuthorized: false,
    systemUrl: '',
    repositoryUrl: '',
    images: [],
    documentation: []
  }
]
```

A exibição do cartão e a autorização para mídias/links são independentes.

## 7. Publicação futura

Antes de publicar em um serviço de hospedagem estática, revise o
conteúdo dos quatro currículos e os certificados; não inclua laudos,
credenciais, dados privados ou documentação não autorizada.
Confirme a autorização dos coautores e da cliente para compartilhar
sistemas, código, demonstrações ou documentação. Os backends e bancos
de dados dos projetos acadêmicos precisam de implantação própria.
Publique somente os arquivos da pasta que contém `index.html`, sem
necessidade de executar build.

Veja `TESTES.md` para o relatório de verificação e roteiro manual.
