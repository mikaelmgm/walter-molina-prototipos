/*
 * V2 · Estudio — textos propios de esta versión (pisan los de assets/js/content.js).
 * Va después de content.js y antes de site.js. v1 y v3 no se tocan.
 */
(function () {
  var T = window.I18N;
  if (!T) return;

  Object.assign(T.es, {
    v2_menu: 'Menú', v2_prev: 'Anterior', v2_next: 'Siguiente', badge_soon: 'En preparación',

    /* inicio + pasos de reserva: sin Google Meet ni plazos */
    card1_text: 'Videoconferencia online conmigo, un proyecto estratégico de imagen y una guía personalizada para que tu barbero lo ejecute.',
    step3_t: 'Nos vemos por videoconferencia',

    /* portada */
    c_lead: 'Una consultoría online conmigo para que sepas exactamente qué corte y qué barba van con vos.',
    c_meta1: 'Videoconferencia online conmigo',
    c_meta2: 'Proyecto estratégico de imagen',
    c_meta3: 'Guía personalizada para mejorar tu imagen',
    c_quote: 'Nunca más vas a tener una <em>segunda</em> oportunidad de causar una buena <em>primera</em> impresión.',

    /* para quién es */
    pq_kicker: 'Para quién es',
    pq_title: 'Para el hombre que va a la barbería y sale <em>siempre igual</em>',
    pq1_t: 'Pedís lo mismo de siempre',
    pq1_d: 'Porque no sabés qué otra cosa te puede quedar bien.',
    pq2_t: 'Copiás el corte de otro',
    pq2_d: 'Una foto de Instagram que en él queda bien y en vos no.',
    pq3_t: 'Tu barba no te convence',
    pq3_d: 'Fallas, poco volumen o un formato que no acompaña tu rostro.',
    pq4_t: 'No sabés qué pedirle al barbero',
    pq4_d: 'Y terminás diciendo “hacé lo que te parezca”.',

    /* la sesión (4 pasos) */
    c_how_lead: 'Una videoconferencia online 1 a 1 conmigo, sin apuro, para entender tu caso y armar tu proyecto de imagen.',
    v2_sess_lbl: 'Videoconferencia',
    v2_how2_t: 'Análisis facial y diagnóstico de cabello y barba',
    v2_how2_d: 'Leo la estructura de tu rostro —proporciones, líneas y rasgos— y analizo tu cabello y tu barba: tipo, crecimiento, densidad y lo que se puede lograr.',

    /* resultados adquiridos */
    c_gain_title: 'Resultados adquiridos',

    /* cierre */
    c_final_title: 'Tu imagen puede comunicar lo que <em>vos</em> deseás al mundo.'
  });

  Object.assign(T.pt, {
    v2_menu: 'Menu', v2_prev: 'Anterior', v2_next: 'Próximo', badge_soon: 'Em preparação',

    card1_text: 'Videoconferência online comigo, um projeto estratégico de imagem e um guia personalizado para o seu barbeiro executar.',
    step3_t: 'Nos vemos por videoconferência',

    c_lead: 'Uma consultoria online comigo para você saber exatamente qual corte e qual barba combinam com você.',
    c_meta1: 'Videoconferência online comigo',
    c_meta2: 'Projeto estratégico de imagem',
    c_meta3: 'Guia personalizado para melhorar sua imagem',
    c_quote: 'Você nunca mais vai ter uma <em>segunda</em> chance de causar uma boa <em>primeira</em> impressão.',

    pq_kicker: 'Para quem é',
    pq_title: 'Para o homem que vai à barbearia e sai <em>sempre igual</em>',
    pq1_t: 'Você pede o mesmo de sempre',
    pq1_d: 'Porque não sabe o que mais pode ficar bem em você.',
    pq2_t: 'Você copia o corte de outro',
    pq2_d: 'Uma foto do Instagram que fica bem nele e não em você.',
    pq3_t: 'Sua barba não te convence',
    pq3_d: 'Falhas, pouco volume ou um formato que não acompanha o seu rosto.',
    pq4_t: 'Você não sabe o que pedir ao barbeiro',
    pq4_d: 'E acaba dizendo “faz o que você achar melhor”.',

    c_how_lead: 'Uma videoconferência online 1 a 1 comigo, sem pressa, para entender o seu caso e montar o seu projeto de imagem.',
    v2_sess_lbl: 'Videoconferência',
    v2_how2_t: 'Análise facial e diagnóstico de cabelo e barba',
    v2_how2_d: 'Leio a estrutura do seu rosto —proporções, linhas e traços— e analiso o seu cabelo e a sua barba: tipo, crescimento, densidade e o que é possível alcançar.',

    c_gain_title: 'Resultados adquiridos',

    c_final_title: 'Sua imagem pode comunicar ao mundo o que <em>você</em> deseja.',
    r_new: 'Novo',
    r_strip_c: 'É barbeiro? Conheça o <em>Barbero Rico</em>, o curso para dobrar o seu faturamento com os mesmos clientes.',
    in_lead2: 'Ensino barbeiros a ganhar mais com cada cliente, e ajudo cada homem a descobrir o corte e a barba que combinam com ele.',
    in_video_kicker: 'Barbero Rico · o curso',
    in_video_title: 'Quantos clientes você atendeu este mês? E quanto cada um deixou para você?',
    in_rico_text: 'Dobre o seu faturamento com os mesmos clientes. O método com o qual faturei mais de R$&nbsp;360 mil em um ano, só com serviços de barbearia.',
    in_rico_bonus: 'Bônus: Manual de Vendas',
    in_rico_cta: 'Conhecer o curso',
    in_consult_text: 'Para você que quer descobrir o seu melhor corte e a sua melhor barba, com um projeto de imagem feito para você.',

    /* ---------------------------------------------- Barbero Rico (curso) */
    r_nav_course: 'Barbero Rico', r_nav_method: 'O método', r_nav_learn: 'O que você aprende', r_nav_bonus: 'Bônus', r_nav_faq: 'Perguntas',
    r_cta_short: 'Comprar',
    r_kicker: 'Curso online · para barbeiros',
    r_title: 'Dobre o seu faturamento com os <em>mesmos clientes</em>',
    r_lead: 'O método com o qual faturei mais de R$&nbsp;360 mil em um único ano, só com serviços de barbearia. Sem trabalhar mais horas. Sem sair atrás de clientes novos.',
    r_cta: 'Quero ganhar o dobro',
    r_cta_how: 'Ver a conta',
    r_meta1: 'Aulas curtas, para ver pelo celular',
    r_meta2: 'Bônus: Manual de Vendas do Barbero Rico',
    r_meta3: '7 dias de garantia',
    r_hook: 'Quantos clientes você atendeu este mês? Agora pense: <em>quanto cada um deixou para você?</em>',
    r_pain_kicker: 'Se isso soa familiar',
    r_pain_title: 'Você trabalha mais do que nunca e o dinheiro <em>não dá</em>',
    r_pain1_t: 'De segunda a sábado na cadeira',
    r_pain1_d: 'Você termina o dia com as costas cansadas e as mãos dormentes.',
    r_pain2_t: 'Você cobra o corte e nada mais',
    r_pain2_d: 'E no fim do mês a conta não fecha: você está deixando metade do seu dinheiro na cadeira.',
    r_pain3_t: 'A receita de sempre: mais clientes',
    r_pain3_d: 'Mais horas, mais posts, mais cansaço. E mesmo assim o dinheiro não dá.',
    r_pain_close: 'O problema não é o seu trabalho. É que ninguém te ensinou <em>onde está o dinheiro</em>.',
    r_acc_kicker: 'O segredo',
    r_acc_title: 'A conta do <em>barbeiro rico</em>',
    r_acc_lead: 'Os barbeiros que mais faturam não atendem mais clientes do que você. Eles fazem cada cliente que senta na cadeira deixar o dobro, sem cobrar mais caro pelo corte.',
    r_calc_clients: 'Clientes por mês',
    r_calc_ticket: 'Quanto cada cliente deixa hoje',
    r_calc_note: 'Coloque os seus números, na sua moeda. É a conta do Manual de Vendas.',
    r_s1_n: 'Hoje', r_s1_t: 'Só corte e barba', r_s1_d: 'O que você cobra em cada atendimento',
    r_s2_n: '+ Passo 1', r_s2_t: 'Um serviço adicional por cliente', r_s2_d: 'Sobrancelha, acabamento, nariz e orelhas: o que fecha o desenho',
    r_s3_n: '+ Passo 2', r_s3_t: 'Um segundo adicional', r_s3_d: 'Para 4 de cada 10 clientes',
    r_s4_n: '+ Passo 3', r_s4_t: 'Produtos para casa', r_s4_d: '35 de cada 100 clientes levam um',
    r_res_t: 'O dobro, com os mesmos clientes', r_res_year: 'Em um ano, a mais:',
    r_learn_kicker: 'O curso',
    r_learn_title: 'O que você vai <em>aprender</em>',
    r_learn_lead: 'Aulas curtas e diretas. Teoria simples e prática real, gravada dentro da barbearia, com clientes de verdade. O que você aprende hoje, aplica amanhã.',
    r_l1: 'Como dobrar o seu faturamento com os mesmos clientes, com números claros e reais.',
    r_l2: 'Em que momento do atendimento oferecer cada serviço adicional, e com quais palavras.',
    r_l3: 'O circuito para vender produtos sem parecer vendedor.',
    r_l4: 'Como fazer os serviços adicionais dentro da barbearia.',
    r_route_title: 'Os 9 passos do atendimento que vende',
    r_route_key: 'Nestes passos, você oferece',
    r_p1: 'Recepção', r_p2: 'Escuta', r_p3: 'Análise facial', r_p4: 'Diagnóstico', r_p5: 'Projeto de imagem',
    r_p6: 'Execução do corte', r_p7: 'Produtos', r_p8: 'Finalização', r_p9: 'Recorrência',
    r_p4_o: 'Você abre uma possibilidade', r_p5_o: 'Um plano, não um corte', r_p7_o: 'O que mantém o resultado',
    r_p8_o: 'O adicional que fecha o desenho', r_p9_o: 'Ele sai com o próximo horário',
    r_chg_kicker: 'Depois do curso',
    r_chg_title: 'O que muda na sua <em>barbearia</em>',
    r_c1: 'Você ganha mais com a mesma agenda de hoje.',
    r_c2: 'Você oferece sem vergonha e sem parecer vendedor.',
    r_c3: 'Seus clientes voltam com mais frequência, e voltam com você.',
    r_c4: 'Você para de depender de clientes novos para crescer.',
    r_c5: 'Você sabe exatamente o que dizer, e em que momento.',
    r_bonus_kicker: 'Bônus exclusivo',
    r_bonus_title: 'Manual de Vendas do <em>Barbero Rico</em>',
    r_bonus_lead: 'O método completo em um só lugar, para ter sempre à mão na sua barbearia: as técnicas de venda, a leitura de cada cliente e o checklist para usar antes de cada atendimento.',
    r_b1: 'A conta do barbeiro rico',
    r_b2: 'Os 9 passos do atendimento que vende',
    r_b3: 'As 4 ferramentas: a pergunta do espelho, a escada do sim, escolher em vez de decidir e o circuito do produto',
    r_b4: 'Ler o cliente: temperamento, momento e linguagem corporal',
    r_b5: 'Frases prontas para a cadeira e checklist do atendimento',
    r_bonus_more: 'Além disso: materiais de apoio para cada etapa e certificado de conclusão. (O manual está em espanhol.)',
    r_trophy_alt: 'Troféu Campeão de Faturamento', r_trophy_cap: 'Campeão de faturamento',
    r_about_kicker: 'Quem te ensina',
    r_about_text: 'Durante anos trabalhei na maior rede de barbearias de visagismo do Brasil. Ali construí este método, e com ele faturei mais de R$&nbsp;360 mil em um único ano, só com serviços de barbearia.',
    r_k: 'mil',
    r_about_fact: 'faturados em um ano, só com serviços de barbearia',
    r_about_quote: 'Eu não atendia mais clientes do que os outros. Fazia cada cliente valer mais.',
    r_who_kicker: 'Para quem é',
    r_who_title: 'Para o barbeiro que já sabe cortar e quer <em>ganhar mais</em>',
    r_w1: 'Barbeiros que trabalham muito e sentem que ganham pouco.',
    r_w2: 'Barbeiros autônomos que querem crescer sem perder clientes.',
    r_w3: 'Donos de barbearia que querem que a equipe fature mais.',
    r_not_title: 'Não é para você se…',
    r_n1_t: 'Você quer aprender a cortar do zero',
    r_n1_d: 'O curso não ensina técnica de corte.',
    r_not_yes: 'Este curso é para ganhar mais com o que você já sabe fazer.',
    r_offer_kicker: 'Seu próximo passo',
    r_offer_title: 'Custa menos que <em>um corte</em>.',
    r_offer_lead: 'Com o que você aplica na primeira semana, recupera o valor. Você entra hoje e amanhã já usa na cadeira.',
    r_cta2: 'Quero ser um barbeiro rico',
    r_pay: 'Pagamento seguro pela Hotmart',
    r_inc_kicker: 'O que inclui', r_inc_title: 'Tudo isto',
    r_i1_t: 'O curso Barbero Rico', r_i1_d: 'Aulas curtas, pelo computador ou pelo celular.',
    r_i2_t: 'Manual de Vendas', r_i2_d: 'O método completo, com frases prontas e checklist.',
    r_i3_t: 'Materiais e certificado', r_i3_d: 'Apoio para cada etapa e certificado ao terminar.',
    r_days: 'dias',
    r_guar_t: 'Garantia de 7 dias',
    r_guar_d: 'Se você entrar no curso e sentir que não é para você, pede o reembolso e devolvemos 100% do seu dinheiro.',
    r_faq_kicker: 'Perguntas frequentes', r_faq_title: 'Antes de <em>entrar</em>',
    r_faq_wa: 'Outra dúvida? Me chame no WhatsApp',
    r_q1: 'Preciso ter experiência?', r_a1: 'Você precisa saber cortar. O curso não ensina técnica de corte: ensina a ganhar mais com cada cliente.',
    r_q2: 'Serve se eu sou funcionário?', r_a2: 'Sim. Se você trabalha por comissão, o que aprender aumenta direto o seu ganho.',
    r_q3: 'Como eu acesso?', r_a3: 'Assim que o pagamento é aprovado, você recebe o acesso por e-mail e entra pelo computador ou pelo celular.',
    r_q4: 'Recebo certificado?', r_a4: 'Sim, ao terminar todas as aulas.',
    r_q5: 'E se não for para mim?', r_a5: 'Você tem 7 dias de garantia. Pede o reembolso e devolvemos 100% do seu dinheiro.',
    r_last_title: 'Amanhã você vai atender os mesmos clientes de sempre. A pergunta é <em>quanto cada um vai deixar para você</em>.',
    r_motto: 'O barbeiro rico não é o que mais corta. É o que faz cada corte valer mais.',
    r_strip: 'Quer descobrir o seu melhor corte e a sua melhor barba? Conheça a <em>consultoria de visagismo</em> online.'
  });

  Object.assign(T.en, {
    v2_menu: 'Menu', v2_prev: 'Previous', v2_next: 'Next',

    card1_text: 'An online video call with me, a strategic image project and a personal guide for your barber to carry out.',
    step3_t: 'See you on the video call',

    c_lead: 'An online consultation with me, so you know exactly which haircut and beard suit you.',
    c_meta1: 'Online video call with me',
    c_meta2: 'Strategic image project',
    c_meta3: 'A personal guide to improve your image',
    c_quote: 'You will never get a <em>second</em> chance to make a good <em>first</em> impression.',

    pq_kicker: "Who it's for",
    pq_title: 'For the man who goes to the barber and always walks out <em>the same</em>',
    pq1_t: 'You ask for the usual',
    pq1_d: "Because you don't know what else could look good on you.",
    pq2_t: "You copy someone else's cut",
    pq2_d: "An Instagram photo that looks great on him and not on you.",
    pq3_t: "Your beard doesn't convince you",
    pq3_d: "Patchy spots, little volume or a shape that doesn't suit your face.",
    pq4_t: "You don't know what to ask your barber",
    pq4_d: 'And you end up saying “just do whatever you think”.',

    c_how_lead: 'An unhurried one-on-one online video call with me, to understand your case and build your image project.',
    v2_sess_lbl: 'Video call',
    v2_how2_t: 'Facial analysis and hair and beard diagnosis',
    v2_how2_d: 'I read the structure of your face —proportions, lines and features— and look at your hair and beard: type, growth, density and what can realistically be achieved.',

    c_gain_title: 'Results you achieve',

    c_final_title: 'Your image can tell the world what <em>you</em> want it to say.'
  });
})();
