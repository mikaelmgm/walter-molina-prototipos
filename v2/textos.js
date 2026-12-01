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
    in_rico_cta: 'Conhecer o curso',
    vc_rico_tag: 'Curso online · para barbeiros',
    vc_rico_text: 'Dobre o seu faturamento com os mesmos clientes.',
    vc_cons_tag: 'Consultoria online · 1 a 1',
    vc_cons_title: 'Consultoria de visagismo',
    vc_cons_text: 'Descubra o corte e a barba que combinam com você.',

    /* ---------------------------------------------- Barbero Rico (curso) */
    r_nav_learn: 'O curso', r_nav_walter: 'Quem ensina', r_nav_bonus: 'Bônus', r_nav_faq: 'Perguntas',
    r_buy: 'Comprar',
    r_tag: 'Curso online · para barbeiros',
    r_sub: '<b>Dobre o seu faturamento</b> com os mesmos clientes.',
    r_lead: 'Sem trabalhar mais horas. Sem sair atrás de clientes novos.',
    r_cta: 'Quero ganhar o dobro',
    r_safe: '7 dias de garantia',
    r_marquee: 'Mesmos clientes · O dobro · Sem mais horas · Sem parecer vendedor · Aplica amanhã ·',
    r_pain1: 'Você trabalha de segunda a sábado.',
    r_pain2: 'Termina o dia cansado.',
    r_pain3: 'E o dinheiro não dá.',
    r_pain_turn: 'O problema não é o seu trabalho. É que ninguém te ensinou <b>onde está o dinheiro</b>.',
    r_calc_tag: 'Faça a sua conta',
    r_calc_title: 'Mesma cadeira. Mesmos clientes. <b>O dobro.</b>',
    r_calc_clients: 'Clientes por mês',
    r_calc_ticket: 'Quanto cada cliente deixa hoje',
    r_calc_now: 'Hoje, por mês',
    r_calc_rico: 'Como barbeiro rico, por mês',
    r_calc_year: 'Em um ano, a mais',
    r_calc_note: 'Na sua moeda. Como chegar ao dobro, eu te ensino no curso.',
    r_learn_tag: 'O curso',
    r_learn_title: 'O que você vai <b>aprender</b>',
    r_t1: 'Números claros', r_t2: 'O momento e as palavras', r_t3: 'Vender sem parecer vendedor', r_t4: 'Os adicionais, na prática',
    r_l1: 'Como dobrar o seu faturamento com os mesmos clientes, com números claros e reais.',
    r_l1d: 'Você vai ver de onde sai o dobro, sem cobrar mais caro pelo corte.',
    r_l2: 'Em que momento do atendimento oferecer cada serviço adicional, e com quais palavras.',
    r_l2d: 'Para oferecer sair natural, e o cliente dizer sim.',
    r_l3: 'O circuito para vender produtos sem parecer vendedor.',
    r_l3d: 'Sem vergonha e sem insistir: o cliente leva o que precisa.',
    r_l4: 'Como fazer os serviços adicionais dentro da barbearia.',
    r_l4d: 'Prática real, gravada na barbearia, com clientes de verdade.',
    r_f1: 'Aulas curtas, pelo celular', r_f2: 'Entre um cliente e outro', r_f3: 'O que aprende hoje, aplica amanhã',
    r_walter_tag: 'Quem te ensina',
    r_count_l: 'faturados em um único ano, só com serviços de barbearia',
    r_walter_p: 'Barbeiro e consultor visagista. Trabalhei na maior rede de barbearias de visagismo do Brasil, e ali construí este método.',
    r_walter_q: 'Eu não atendia mais clientes do que os outros. Fazia cada cliente valer mais.',
    r_trophy_alt: 'Troféu Campeão de Faturamento', r_trophy_cap: 'Campeão de faturamento',
    r_bonus_tag: 'Bônus exclusivo',
    r_bonus_title: 'Manual de Vendas do <b>Barbero Rico</b>',
    r_bonus_p: 'Para ter sempre à mão na sua barbearia: as técnicas de venda, a leitura de cada cliente e um checklist para usar antes de cada atendimento. (O manual está em espanhol.)',
    r_bonus_plus: '+ Materiais de apoio e certificado de conclusão',
    r_quiz_tag: 'Em 10 segundos',
    r_quiz_title: 'É <b>para você</b>?',
    r_q_cut: 'Você já sabe cortar?',
    r_q_work: 'Você atende clientes, na sua barbearia ou na de outro?',
    r_q_more: 'Quer ganhar mais sem somar horas nem clientes?',
    r_yes: 'Sim', r_no: 'Não',
    r_res_wait: 'Responda as três e eu te digo.',
    r_res_yes: '<b>O Barbero Rico é para você.</b> Você aplica já no próximo atendimento.',
    r_res_cut: 'Ainda não: o curso não ensina técnica de corte. É para ganhar mais com o que você já sabe fazer.',
    r_res_work: 'Quando começar a atender clientes, guarde esta página: o método é para a cadeira.',
    r_res_more: 'Então não é para você: o curso é para ganhar mais com os mesmos clientes.',
    r_offer_tag: 'Seu próximo passo',
    r_offer_title: 'Custa menos que <b>um corte</b>.',
    r_offer_p: 'Com o que você aplica na primeira semana, recupera o valor.',
    r_inc1: 'Curso Barbero Rico completo', r_inc2: 'Manual de Vendas do Barbero Rico', r_inc3: 'Materiais de apoio e certificado',
    r_cta2: 'Quero ser um barbeiro rico',
    r_days: 'dias',
    r_guar: '<b>Garantia de 7 dias.</b> Se sentir que não é para você, devolvemos 100% do seu dinheiro.',
    r_pay: 'Pagamento seguro pela Hotmart · Acesso imediato por e-mail',
    r_faq_tag: 'Perguntas frequentes', r_faq_title: 'Antes de <b>entrar</b>',
    r_q1: 'Preciso ter experiência?', r_a1: 'Você precisa saber cortar. O curso não ensina técnica de corte: ensina a ganhar mais com cada cliente.',
    r_q2: 'Serve se eu sou funcionário?', r_a2: 'Sim. Se você trabalha por comissão, o que aprender aumenta direto o seu ganho.',
    r_q3: 'Como eu acesso?', r_a3: 'Assim que o pagamento é aprovado, você recebe o acesso por e-mail e entra pelo computador ou pelo celular.',
    r_q4: 'Recebo certificado?', r_a4: 'Sim, ao terminar todas as aulas.',
    r_q5: 'E se não for para mim?', r_a5: 'Você tem 7 dias de garantia. Pede o reembolso e devolvemos 100% do seu dinheiro.',
    r_q6: 'Tenho outra dúvida', r_a6: 'Me chame no WhatsApp',
    r_last: 'O barbeiro rico não é o que mais corta. <b>É o que faz cada corte valer mais.</b>',
    r_cross: 'Quer melhorar a sua própria imagem? Conheça a <b>consultoria de visagismo</b>.',
    r_sticky: 'Dobre o seu faturamento com os mesmos clientes',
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
