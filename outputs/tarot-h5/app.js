    const POS = ["过去", "现在", "未来"];
    const CARDS = [
      { id: 0, name: "愚者", en: "Fool", kw: ["出发", "轻装", "信任"], what: "愚者是大阿尔卡那的第 0 张，排在魔术师之前，也排在所有有号码的牌之前。他不占一个已经开始的位置，站在整副牌的门口。牌面上他走到崖边，衣服上是太阳和花，手里一朵没有刺的白玫瑰，棍子上只挂一个小包袱，小白狗对着他的脚踝叫。眼睛看着天，脚已经离开地面。这张牌的人还没有厚厚的行囊，也还没有一张画完的地图。", means: "它代表出发、轻装，以及对还没看完的路的信任。正位时看那只已经迈出去的脚：一件事可以从很小的动作开始，路是走出来的，计划可以比第一步短。逆位时人还在崖边，脚收回来了。读的时候要分开两件事。一种是这一步确实还没准备好，材料、人和时间都没齐。另一种是这个地方待不住，想用一个新开头把不舒服盖过去。两种都叫想走，处理的方式完全不同。", up: "他站在崖边，衣服上拼着太阳和花，手里一朵没有刺的白玫瑰，棍子上只挂一个小包袱。小白狗对着他的脚踝叫，提醒这一步有多陡；他的眼睛却看着天，脚已经离开地面。这张牌的出发很轻，轻到还没问目的地，也还没把路看完。行李少，是因为真正要带的东西会在走的时候才出现。今天把一件一直停在脑子里的事拿出来，只做看得见的那一下：写开头、发出第一条、约上第一次。前后都留一点空。排满的一天迈不出这张牌要的那一步。若你还在等一份完整计划才肯动，计划可以比第一步短。", rev: "牌倒过来，人还在崖边，脚却收回来了。玫瑰还在，狗还在叫，那一步停在半空。想离开，和真的出发，是两件事。空的那一步里，有时是还没准备好，有时只是这个地方待不住，想用一个新开头把不舒服盖过去。今天先分清是哪一种。没准备好，就把已经开始、却一直没往下做的那件收一收：材料、对话、半成品，归到能接着做的状态。只是待不住，新题目先别许，许了也会在下一张日程里再停一次。这一天把脚放回已经踩实的地方。" },
      { id: 1, name: "魔术师", en: "Magician", kw: ["手头", "专注", "做成"], what: "魔术师是大阿尔卡那第 1 张。愚者迈出第一步之后，他是第一个把工具拿起来用的人。桌上摆着杖、杯、剑、币，分别对应行动、情感、思想和物质。头顶的符号与他举起的手、指向地面的手连成一条线，意思是上面的意图可以落到下面的手上。脚边的花园已经长出来了，说明材料不是还要去远方找的。", means: "它代表手头已有的资源、专注，和把一件事做成的能力。正位时，四种工具都在，缺的是把注意力收成一件事，收到能拿给别人看的程度。逆位时工具还在，手却同时伸向好几处。每一件都开了头，每一件都停在“再弄一下就好”。读这张牌，先数你今天真正在做的件数。超过一件还都没有结果，就是逆位的读法。只有一件，并且下一步写得出来，就是正位。", up: "桌上摆着杖、杯、剑、币，头顶的符号和他举起的手、指向地面的手连成一条线，花园已经长到脚边。材料是齐的。这张牌很少是再去找一件东西，它是把已经有的收成一件事。注意力散开时，四种工具都像不够；收成一条线时，桌上这些就够用。今天选定一件，做到能拿给别人看的程度再抬头。会可以往后推，新的工具先不买、不学、不收集。那一件的下一步写进日历，做完再看旁边的。忙着准备，在这张牌里不算开始。", rev: "工具还在桌上，手却同时伸向好几处。每件都开了头，每件都停在“再弄一下就好”。一天看起来很满，没有一件到达能交出去的形状。牌倒过来的时候，力气常常用在切换、解释、再开一个标签，用在让自己显得正在做事。今天从日程里划掉一件你其实没在做的事，公开地停掉。剩下的那件才有整段时间。划掉的标准很简单：这周没有人在等它的结果。忙本身不算进展。" },
      { id: 2, name: "女祭司", en: "Priestess", kw: ["安静", "直觉", "未说"], what: "女祭司是第 2 张，坐在神殿门内。她前面是黑白两根柱子，一明一暗，她哪一边都不靠死。膝上放着一卷还没打开的卷轴，身后是石榴纹的幕布，脚下有一弯月。魔术师把事情做出来，她在那之前守着还没说出口的知道。卷轴不打开，不是因为没有内容，是因为还没到打开的时候。", means: "它代表安静、直觉，和不必立刻公开的判断。正位时，答案已经在，只是说早了会变成别人的句子。安静本身是这张牌的工作，要留给判断一段没有人打断的时间。逆位时，卷轴还是卷着，你心里却已经知道写的是什么。再用“再看看”站在两柱中间，沉默就从等待变成躲避。读的时候问自己一句：我是还没想清楚，还是已经想清楚、只是不肯落笔。", up: "她坐在黑白两柱之间，膝上是一卷还没打开的卷轴，身后是石榴纹的幕布，脚下是一弯月。两根柱子一明一暗，她哪边都不靠死。有些答案已经在，只是还没被大声说出来，说早了会变成别人的句子。今天少问一轮别人，少排会，留一段没有人找你的时间。安静在这里是工作：让判断自己浮上来，再决定要不要讲、讲给谁。若这一天被填满，卷轴会一直卷着，你却以为自己还没想法。想法有，只是没有留给它出现的空档。", rev: "卷轴还是卷着，你却已经知道里面写的是什么。两柱还在，你用“再看看”站在中间，一天又一天。沉默本来可以是等待。等久了，心里已经有结论，沉默就变成躲避。可以不立刻宣布给所有人，但不能对自己也没有立场。今天把那个判断写下来，哪怕先只放在自己看得到的地方：选哪边、不选哪边、为什么。写完，这件才从“还在感觉”变成“已经知道”。明天要不要说，是另一天的事。" },
      { id: 3, name: "女皇", en: "Empress", kw: ["滋养", "身体", "丰盛"], what: "女皇是第 3 张，大地与生长的一面，和后面的皇帝相对。她坐在麦田和溪水边，身后是树林，脚下是垫子和花，身边都是已经长出来的东西。皇帝管边界和规则，她管事物靠什么被养大。牌上没有工期，有的是土壤、水和已经结出的果实。", means: "它代表滋养、身体和丰盛。丰盛在这里很具体，是饭、是觉、是一段还没回的话，是让人和事有地方继续长。正位时，这些土壤被排进今天，产出才长得出来。逆位时麦子还在长，照顾的方向却只朝外，没有一条流回自己。读的时候看日历上有没有一段不必展示、不必交差的时间。有，是正位。全是给别人的交付，是逆位。", up: "她坐在麦田和溪水边，身后是树林，脚下是垫子和花，身边都是已经长出来的东西。丰盛在这张牌里很具体，是饭、是觉、是一段还没回的话，是让人和事有地方继续长。今天把这些排在产出前面：一顿坐下来吃完的饭，一段能睡着的时间，一封你欠了别人或别人欠了你的回复。养住了，后面的事才长得出来。若日历上只有交付，没有这些，女皇会提醒你，长出来的东西都需要土壤，土壤就是今天这些不起眼的安排。", rev: "麦子还在长，人却一直往外给。森林、溪水、麦田都在牌上，照顾的方向却只朝外，没有一条流回自己。付出若没有收回来的时候，先缺的是你。今天可以理直气壮地从别人的事里拿回一点时间。吃饭、睡觉、什么都不交差，也算这一天做成了。收回来不是停下所有关系，是让今天至少有一段只属于你的、不必展示的时间。这段时间要短到你真的守得住，比如四十分钟不回消息。守住一次，比空谈一个完全属于自己的周末更像这张牌。" },
      { id: 4, name: "皇帝", en: "Emperor", kw: ["边界", "秩序", "担当"], what: "皇帝是第 4 张，与女皇相对。他坐在刻着公羊的石座上，背后是赤裸的山，一手权杖，一手金球。山是不动的那一部分，权杖用来划边界，金球表示这块地归谁管。女皇让东西长出来，皇帝决定长到哪里算完、谁对这一块负责。", means: "它代表结构、担当，以及做到哪算完。正位时，边界让别人知道可以靠到哪里，也让你知道哪件事不用再加条件。规则说清楚：谁做、做到哪、什么时候交、什么不算在里面。逆位时山还在，座位却坐得太死，权杖伸进每一个细节。看着像负责，其实是不放心。读的时候分清你今天是在拍板，还是在盯一个你其实抓不住的进度。", up: "他坐在石座上，座上刻着公羊，背后是赤裸的山，手里的权杖和金球是用来划边界的。边界让别人知道可以靠过来的位置，也让你知道做到哪算完。没有边界的负责，会变成所有事都堆到你这里。今天把一件事的规则说清楚：谁做、做到哪、什么时候交、什么不算在里面。说完就按这个走，临时加的条件先记下，不塞进今天。山是不动的那一部分。今天要立住的，就是这一件的山。" , rev: "山还在，座位却坐得太死。公羊还刻在椅子上，权杖却伸进了每一个细节。盯着的样子很像负责，其实是不放心别人，也不放心自己放手之后的样子。松开一个你其实抓不住的细节，局面不会因此散掉。今天少管一处，把那处时间还给真正要你拍板的事。拍板是皇帝的工作，盯进度条上的每一格，常常是焦虑借了负责的名字。少管的那一处，今天就不要再打开。打开一次，人又会坐回那张太死的座位上。" },
      { id: 5, name: "教皇", en: "Hierophant", kw: ["请教", "方法", "承诺"], what: "教皇是第 5 张，传统与传授的牌。他坐在两名学徒面前，一手权杖，一手祝福，脚边是两把交叉的钥匙。钥匙来自已经走过的路，可以交给下一个人。这张牌里的知识不是私人灵感，是一套能被重复、能被提问、也能被拒绝的做法。", means: "它代表请教、方法，和可以交出去的规矩。正位时，有人做过，就不必从头发明。要问的是步骤、当时卡在哪、什么可以不学，问完就要把门打开走过去。逆位时钥匙还在，这把锁不一定还是你的。学徒还跪着，规矩还在被重复，心里却已经有一句没说出口的不认。读的时候先问：这条规矩我现在还认不认。认，就照做到底。不认，就改一条，并告诉会被影响到的人。", up: "他坐在两名学徒面前，一手是权杖，一手是祝福，脚边是交叉的钥匙。有人把路走过，方法写成了可以交给下一个人的样子。今天不必从头发明。请教一个真正做过的人，或照着一套靠得住的做法走。问的时候问步骤、问他当时卡在哪、问什么可以不学。问完，把对方的方法排进后面两天，而不是再收藏成一份资料。钥匙是用来开门的。门开了，就要走过去。", rev: "钥匙还在，这把锁不一定还是你的。学徒还跪着，规矩还在被重复，可你心里已经有一句没说出口的不认。旧规矩继续有效，常常只因为没人问过它是谁定的、现在还管不管用。遵守之前，先问你还认不认。认，就认真照做，做到底。不认，今天就改一条，写下来，告诉会被影响到的人。一边遵守一边抵触，两头都做不成。改的那一条要小，小到今天能改完，也小到别人听得懂你改的究竟是哪一条。" },
      { id: 6, name: "恋人", en: "Lovers", kw: ["选择", "对齐", "真心"], what: "恋人是第 6 张。牌面中央站着一个必须选择的人，两边各有一个人、各有一棵树，一棵是知识，一棵是生命。山上的天使张开翅膀看着。这张牌常被看成爱情，在韦特牌里它首先是选择：两边都可以过，只能走一条。", means: "它代表选择、对齐，和你真正要过的日子。正位时，两个选项都成立，难就难在都好看。读法是当着自己的面选定一个，告诉相关的人，把另一边从日历里拿掉。逆位时人还站在中间，两棵树都在，翅膀也还张着，选择停在“再比较一下”。犹豫会占掉时间、睡眠和说话的空隙。不选，结果会由别人或由期限来定。读的时候看你是已经有答案，只是不肯说出口。", up: "一个人站在两个都成立的人之间，天使在山上张开翅膀，背后是知识之树和生命之树。两边都好看，这正是这张牌难的地方。它讲的是选择，是在两个都能过的日子里，选和你真正要过的那一个一致的。今天把选择说出来，告诉相关的人。选定之后，另一边先放下，从日历里拿掉，免得它继续占着注意力。天使在上面看着，是要你当着自己的面选，选完就走。" , rev: "人还站在中间，两棵树都在，翅膀也还张着，选择却停在“再比较一下”。两边都舍不得放，犹豫本身就在占时间、占睡眠、占和别人说话的空隙。不选，结果会由别人或由期限来定。今天给一个结论，哪怕是“先做这个，那个先停”。写下来，发给该知道的人。明天才不会还站在同一个岔路口，把同一组理由再想一遍。结论用一句就够。一句比一段理由更难逃，也更不容易被你自己在明天改口。" },
      { id: 7, name: "战车", en: "Chariot", kw: ["推进", "意志", "方向"], what: "战车是第 7 张。两只颜色不同的斯芬克斯拉着车，一只黑、一只白，车上的人穿着铠甲，手里没有缰绳。背后是一座已经离开的城。两股力气都在，方向不靠绳子，靠他自己认定。城留在后面，说明这一段已经出发，不是还在门口讨论要不要走。", means: "它代表意志、推进和方向。正位时，选定一边，把最重要的一件送到下一个能交出去的点。讨论可以留到交出去之后。逆位时两只斯芬克斯往不同的方向拉，车还停在原地，铠甲却已经穿上。硬加速，散的是车。读的时候先看方向有没有写成一句别人能照着走的话。写得出来，就往前推。写不出来，今天只做对齐，不排冲刺，也不承诺新的截止日期。", up: "两只颜色不同的斯芬克斯拉着车，一只黑、一只白，车上的人没有缰绳，铠甲上是前进的符号，背后是一座已经离开的城。两股力气都在，方向靠他自己认定。今天要做的是选定一边，然后往前，把最重要的一件送到下一个能交出去的点。少左右看，少开一轮新的讨论。城在背后，说明这一段已经出发了。讨论可以留到交出去之后。今天的日历上，推进比对齐占更多格子。", rev: "两只斯芬克斯往不同的方向拉，车还停在原地，城里的人已经穿上了铠甲。硬加速，散的是车。眼前的阻力是在提醒方向还没定：两件事都想赢，两个说法都想保留。先对齐再加速。今天只回答“往哪边”，写下一句能让别人照着走的话。这句话没写出来之前，不排冲刺，不承诺新的截止日期。铠甲已经穿上，不代表车已经动了。今天的工作是认方向，认完就可以把冲刺从日历上拿掉。" },
      { id: 8, name: "力量", en: "Strength", kw: ["耐心", "温柔", "稳住"], what: "力量是第 8 张，在韦特牌里排在隐者之前，不排在正义之前。牌上的人没有搏斗。她穿着白衣，戴着花环，头上是一个横放的无穷符号，手轻轻按着狮子的嘴，狮子贴着她的身子。力气在这张牌里不是吼出来的，是一次次把嘴按住，事情仍然继续。", means: "它代表耐心、温柔，和持续得下去的力气。无穷符号的意思是这股力可以长久，长久靠的是轻。正位时，对那件难的事、对一起做的人、对自己，都留一点余地，催促和证明自己很用力的部分可以少排。逆位时狮子还在，花环还在，手却在硬撑。看着像负责，身体已经在喊停：睡不着，说话带火，小事也想推倒重来。读的时候看你是在把事情做完，还是在用撑着代替休息。", up: "她没有搏斗。白衣，花环，头上是一个横放的无穷符号，手轻轻按着狮子的嘴，狮子贴着她的身子。有用的力气是把声音放轻，事情仍然做完。对那件难的事、对一起做的人、对自己，都留一点余地。今天把那件难的事做完，催促、解释和证明自己很用力的部分可以少排。无穷符号的意思是这股力气可以持续，持续靠的是轻，是一次次把嘴按住，而不是一次吼完。", rev: "狮子还在，花环还在，手却在硬撑，无穷的符号被拧成了不能停。撑着的样子很像负责，身体已经在喊停：睡不着、一句句都带着火、小事也想推倒重来。承认累，并不会让这件事失败，只会让你明天还能继续。今天把重要决定挪到明天，只留必须做的一小件。休息写进日程，写明开始和结束，才算数。只写“早点睡”，到了晚上还是会被一件小事吃掉。有开始和结束，狮子才真的松口。" },
      { id: 9, name: "隐者", en: "Hermit", kw: ["独处", "退一步", "照路"], what: "隐者是第 9 张。他离开人群，站在雪地上，灰袍，手杖，一盏灯只照脚下那一圈，远处的山是暗的。灯不必照亮整条路。这张牌的人不是消失，是从热闹里撤到刚好能看清下一步的距离。", means: "它代表独处、退一步，和自己把路照亮。正位时，会可以推，消息可以晚回，一个问题要在没有讨论的时候想完。想完的结论先写下来。讨论是把灯举高，这张牌要的是先把脚下看清。逆位时灯还亮着，人却背过身。想得很清楚，清楚只留在自己这边，就带不回要一起走的人那里。独处一旦变成躲开，读法就反过来：今天要安排的是一次短的说明，把结论送出去。", up: "他站在雪地上，灰袍，手杖，一盏只照脚下那一圈的灯，远处是暗的山。灯不必照亮整条路。今天适合从热闹里撤出来，把一个问题想清楚：到底卡在事实、卡在人，还是卡在你还没承认的那个判断。会可以推掉，消息可以晚回。想完的结论先写下来，不必立刻拿去讨论。讨论是把灯举高，这张牌要的是先把脚下看清。写下来的那几行，就是今天的产出。", rev: "灯还亮着，山还在，人却背过身去。想得很清楚，清楚只留在自己这边，就带不回要一起走的人那里。独处一旦变成躲开，想完了也要走回去。今天安排的是一次说明：短、具体、把结论说给该知道的人。说明包括你决定了什么、还没决定什么、需要对方做的那一件。灯提在手里，是为了照路，路是要走回去的。说明不要变成又一轮讨论。你带去的是结论，需要对方做的那一件，也只留一件。" },
      { id: 10, name: "命运之轮", en: "Fortune", kw: ["转机", "时机", "起落"], what: "命运之轮是第 10 张，前半副大阿尔卡那的转折。轮子自己在转，轮上有上升的形象，也有下降的形象，四角是四个读着书的生物，字母跟着圈走。没有人在推这只轮子。按住它，手会酸，轮子也不一定停。上升和下降印在同一张牌上，本来就不是只升不落。", means: "它代表时机、转机，和会重复出现的起落。正位时，有些事正在自己转动。转到你面前就伸手，比把一天的日程排死更有用。空档要真的空着，写在日历上，不然会被别的事填上。逆位时同一个位置又转回来了，这句话、这个会、这个周末似曾相识。重复的多半不是运气，是一个还没改的习惯：时间、人，或你总是答应的方式。读的时候看这件事是第一次转到你面前，还是已经转过一圈。", up: "轮子自己在转，轮上有上升的、下降的，四角是四个读着书的生物，字母跟着圈走。有些事正在自己转动，按住轮子，手会酸，轮子不一定停。转到你这边时伸手，比把日程排死更有用。今天留一个真正空着的档，接那件突然来、又确实该接的事：一个回复、一次改期、一个你等过的机会。空档要写在日历上，不然会被别的事填上。上升和下降都在同一张牌里，今天接住的是转到你面前的那一格。", rev: "同一个位置又转回来了。书还是那些书，生物还在四角，你却觉得这句话、这个会、这个周末的安排似曾相识。重复出现的局面，多半是一个还没改的习惯，是时间、人、或者你总是答应的那种方式。这次可以下车。换时间、换人，或直接拿掉那个反复出现的安排。改在今天，写进日历，不等下一圈再抱怨同一件事。拿掉之后，原来的时间不要立刻补上另一件同类的事。轮子看起来换了，习惯却还在。" },
      { id: 11, name: "正义", en: "Justice", kw: ["诚实", "取舍", "后果"], what: "正义是第 11 张。她坐在帷幕前，冠上是方块，一手竖着剑，一手托着秤。剑把事情切开，秤看谁承担了什么。帷幕是拉上的，意思是先处理眼前这本账，再去看幕后还有什么。公平在这张牌里不是各退一步的含糊，是各归各位。", means: "它代表诚实、取舍和后果。正位时，把事实摆到桌上：谁做了什么、谁还欠哪一步、哪一句承诺没有写下来。写清之后再往下排。没写清的责任，后面会变成情绪和返工。逆位时秤还在，剑偏了一点。你在给某一笔账找理由，包括自己的那一笔：时间不够、别人没配合、当时情况特殊。理由可以成立，账还是要算。读的时候先算自己这一侧，不要一开始就把别人的账混进来。", up: "她坐在帷幕前，冠上是方块，一手竖着剑，一手托着秤。剑把事情切开，秤看谁承担了什么。公平在这张牌里是各归各位，是看清谁承担了什么。今天把事实摆到桌面上：谁做了什么、谁还欠哪一步、哪一句承诺没有写下来。写清之后再往下排。没写清的责任，会在后面变成情绪和返工。帷幕是闭着的，意思是先处理眼前这本账，再去看幕后还有什么。", rev: "秤还在，剑偏了一点，冠也还戴着。你在给某一笔账找理由，包括自己的那一笔：时间不够、别人没配合、当时情况特殊。理由可以成立，账还是要算。今天先把自己的那笔算完：哪件是你该做、却一直推给别人或推到以后的。那一件今天做，做完再谈别人欠你的。做的时候不要顺便把别人的账也算进来。自己这一侧扶正了，剑才有机会回到中间。" },
      { id: 12, name: "倒吊人", en: "Hanged", kw: ["暂停", "换角度", "等待"], what: "倒吊人是第 12 张。他自愿倒挂在一棵还活着的树上，头朝下，双手背在身后，脸上没有挣扎，头上有一圈光。树没有枯，挂着是他自己选的。这张牌的暂停不是被困住，是换一个方向看同一件事。头朝下的时候，原来看成墙的地方会露出一条缝。", means: "它代表暂停、换角度看，和主动的等待。正位时，卡住的事先别排进展。把事情从结果往前重写一遍，看第一步其实在哪里，写完先放着。悬着的这一天，是为了让明天的步骤变得不一样。逆位时人还挂着，光环还在，绳子已经不是自己选的。暂停一开始是为了看清，看清之后还挂着，就只是不做决定。树不会替你解下来。读的时候问：我还在看，还是我已经看见了、只是不肯落地。", up: "他自愿倒挂在活木上，一头金光，脸上没有挣扎，双手背在身后。树还活着，挂着是他自己选的。先别挣。换一个角度看，卡住的地方会露出一条缝：缺的也许是一句没问的话，是一个你一直当成前提的假设。这里的等待是主动的。今天不排进展，把这件事倒过来重写一遍，从结果往前写，看第一步其实在哪里。写完先放着。悬着的这一天，是为了让明天的步骤变得不一样。", rev: "人还挂着，光环还在，绳子已经不是自己选的。暂停一开始是为了看清，看清之后还挂着，就只是不做决定。树不会替你解下来。今天要给一个结论，从“再看看”改成“就这样做”，或“这件停止”。结论写给相关的人，写进日程。落地的那一下可能很小，小到只是一封邮件。有了它，这件才算从树上解下来。邮件可以很短，短到不在场的人也能转述。转述得了，结论才算落地。" },
      { id: 13, name: "死神", en: "Death", kw: ["结束", "卸下", "空出"], what: "死神是第 13 张。白马上的人穿着黑甲，打着一面白底的玫瑰旗。前面有倒下的、有跪着的，也有站着迎接的，太阳在两座塔之间升起。旗还在往前走，太阳还在升起。这张牌在大阿尔卡那里讲结束，讲把位置腾出来，不讲灾祸，也不讲惩罚。", means: "它代表卸下、收尾，和把位置留给后面的事。正位时，一件该结束的要被划掉：一个版本、一段还占着日历的旧安排、一个你已经不再做的承诺。结束要变成相关的人都知道的事。空出来的时间先别立刻填满，填满了就看不出腾出来的位置。逆位时马还在走，旗还在，你还抓着已经过去的版本：旧稿、旧说法、一段你知道已经结束的合作。读的时候看你的手还放在哪一件已经结束的东西上。", up: "白马上的死神穿着黑甲，打着一面白底玫瑰旗，前面有倒下的、有跪着的，也有站着迎接的，太阳在两座塔之间升起。结束是给下一件事腾位置，是旗还在往前走。今天把一件该结束的划掉：一个版本、一段还占着日历的旧安排、一个你已经不再做的承诺。划掉时告诉相关的人，让结束变成共同知道的事。空出来的时间先别立刻填满。填满了，就看不出这张牌腾出来的位置。" , rev: "马还在走，旗还在，太阳也升着，你还抓着已经过去的那个版本：旧稿、旧说法、一段你知道已经结束的合作。松手的那一天，这件事才算结束。今天放下它。归档、关掉、说一句“就到这里”。抓着的时间会一直占着后面的格子，让新的事只能挤在边上。放下可以很短，短到一个文件夹的名字改成“完”。名字改了，日历才改得动。旧版本若还留在桌面上，手会在空的时候再打开它。今天把它移到一个你不会顺手点开的地方。" },
      { id: 14, name: "节制", en: "Temperance", kw: ["分寸", "调和", "慢慢"], what: "节制是第 14 张。天使一脚踏在水里，一脚踏在地上，把水从一只杯子慢慢倒进另一只。远处有一条通向山的路，额上是太阳。水没有洒出来。两种相反的东西被兑在一起，慢是为了不断流，不是为了停住。", means: "它代表分寸、调和，和可以持续的节奏。正位时，一天不适合走极端，不适合上午全部冲刺、下午全部空掉。深度做事、见面、什么都不产出的休息要交错开。一天结束时还接得上明天，就是这张牌要的结果。逆位时天使还站着，路还在，两只杯子对不齐，水倒在外面。两头都迁就，两头都不到位。读的时候数你今天同时答应的事。超过一头还都做不到自己的标准，就是逆位，要明确推迟其中一头。", up: "天使一脚在水里，一脚在地上，把水从一只杯子倒进另一只，远处是一条通向山的路，额上是太阳。两种相反的东西被兑在一起，水没有洒出来。今天不适合走极端，不适合上午全部冲刺、下午全部空掉。把节奏排均匀：一段深度做事，一段见面，一段什么都不产出的休息，交错开。倒水的动作很慢，慢是为了不断流。今天的成果是一天结束时，你还接得上明天，而不是被掏空。", rev: "水倒在杯子外面。天使还站着，路还在，两只杯子却对不齐。两头都迁就，结果哪头都不到位：两个会都出了席，两件事都没有往前；两个要求都答应，两个都做不到你自己的标准。调和一旦变成把判断稀释掉，就谁也没照顾好。今天只保留一头，另一头明确推迟，推迟写出来，写给自己也写给在等的人。写出来，心里那头才真的放下。推迟若只存在于你的打算里，另一头还会在下午把你叫回去。" },
      { id: 15, name: "恶魔", en: "Devil", kw: ["惯性", "欲望", "看清"], what: "恶魔是第 15 张。座上的形象举着火把，下面一男一女脖子上套着锁链，锁链是松的，手抬得起来。他们不是被焊死的。留下，常常是因为那件事还能给一点熟悉的感觉：总在刷新的页面、其实可以不去的会、做完也没有结果的加班。", means: "它代表惯性、欲望，和你其实走得开的束缚。正位时，先看清锁是松的，不必今天把整段习惯拆完。那个总在重复的安排，少一次，再看自己还想不想回去。逆位时人开始转过身，火把还在后面烧。松绑的第一步很小：少一次、晚一点、说一句具体的不。含糊的“我尽量”会让锁回到原来的位置。读的时候找那根你自己捏着、却说是别人套上的链子。", up: "恶魔站在石座上，举着火把，下面两个人的锁链是松的，环套在脖子上，手却抬得起来。你留下，多半是因为习惯，因为那件事还能给你一点熟悉的感觉：那个总刷新的页面、那场其实可以不去的会、那段做完也没有结果的加班。看清这一点就够，不必今天把整段习惯拆完。那个总在重复的安排，今天少一次。少一次之后，看自己还想不想回去。锁是松的，这个事实先被你自己看见。", rev: "锁链松了，人开始转过身，火把还在后面烧。松绑的第一步往往很小：少一次、晚一点、说一句不。今天做这个就够。推掉一件你其实可以不做的事，回掉那个邀请，划掉那条并非必须的待办。说出口的“不”要具体，具体到哪一天、哪一件。含糊的“我尽量”，锁还在原来的位置。一句清楚的拒绝，就是这一天的进展。含糊的推脱会在明天变回原来的安排。今天的“不”要让对方不必再追问一次。" },
      { id: 16, name: "高塔", en: "Tower", kw: ["突变", "真相", "拆掉"], what: "高塔是第 16 张。闪电从塔顶劈下，金色的冠冕掉下来，人从窗口落下，窗里冒出火。冠冕是后来加上去的，掉了以后，露出的才是塔实际的高度。这张牌讲一个站不住的结构突然露底。再补一面墙，救不了本来就歪的那根柱子。", means: "它代表突变、真相，和必须拆掉的部分。正位时，先找那根柱子：一个前提已经不成立的计划，一个所有人都知道有问题却还在加会的项目。今天的动作是撤，或至少不再往上加。逆位时塔还站着，闪电先在心里响了。你在提前害怕一场还没发生的倒塌，把疲倦读成了灾难。累，和真的要塌，要分开看。读的时候把担心写成句子，每句旁边写你实际看见的事实。事实撑不住的那几句，就不是高塔。", up: "闪电从左上角劈开塔顶，金色的冠冕掉下来，两个人从窗口落下，火焰从窗里冒出。摇晃的结构会自己倒下。再补一面墙，救不了本来就歪的那根柱子。今天先找那根柱子：一个前提已经不成立的计划、一个所有人都知道有问题却还在加会的项目。停掉它，或至少今天不再往上加。落下看起来可怕，冠冕掉了，露出的才是塔实际的高度。今天的勇气是撤，是让一个不成立的安排从日历上消失。", rev: "塔还站着，窗还是窗，闪电先在心里响了。你在提前害怕一场还没发生的倒塌，把疲倦读成了灾难。累，和真的要塌，要分开看。今天不排大改，不连夜重做，不把团队叫来推翻上周的决定。把担心写成三句话，每句旁边写你实际看见的事实。三句话写完，往往只剩一句需要明天处理。其余的，是太累了。太累了，就去睡。三句话写完就合上，今晚不再加第四句。第四句通常又是累，不是新的事实。" },
      { id: 17, name: "星星", en: "Star", kw: ["修复", "远处", "希望"], what: "星星是第 17 张，紧接在高塔之后。高塔把站不住的拆掉，星星是夜里剩下的那盏小灯。她跪在池边，一脚在水里，把水同时倒进池塘和土地。头顶一颗大星，周围七颗小星，远处一棵树上停着鸟。水倒进土地，是给很久以后才用得上的地方浇。", means: "它代表修复、远处的希望，和给以后的自己留一点水。正位时，排一件对很久以后有用的小事就够：存一份以后找得到的资料，写一段还没人要的草稿，学一个以后用得上的步骤。星星不负责照亮整个白天。逆位时星还在，树还在，水却倒回自己手里，池塘没有接住。希望若只停在“等有空再做”，会慢慢变淡。读的时候看这件愿望今天有没有一个放得进空档的动作。没有动作，大星只是好看。", up: "她跪在池边，一脚在水里，把水同时倒进池塘和土地。头顶一颗大星，周围七颗小星，远处是一棵树上的鸟。夜里仍然有一盏很小的灯。水倒进土地，是给很久以后的自己浇。今天排一件对很久以后有用的小事：存一份以后找得到的资料、写一段还没人要的草稿、学一个以后用得上的步骤。这件事今天做完就够，不必立刻产生回报。星星不负责照亮整个白天。它负责让你记得，有一件事是为了以后。" , rev: "星还在，树还在，水却倒回了自己手里，池塘没有接住。希望如果只停在想象里，会慢慢变淡，变成一句“等有空再做”。给它一个今天就能做的动作：发出去、存下来、约一个时间、写下第一段。动作要小到今天的空档放得下。做完这一步，愿望才落到日程上。没有这一步，大星只是好看。好看存不住水。这一步做完就停，不要顺着做成一个大项目。星星要的是水落到土里，不是再挖一口井。" },
      { id: 18, name: "月亮", en: "Moon", kw: ["雾", "不确定", "小步"], what: "月亮是第 18 张。月亮的脸有一点不安，光照着一条通向两座塔的路。路边一狗一狼都朝月叫，水里一只螯虾正往岸上爬。路是看得见的，路的尽头和叫声的意思都看不清。这张牌出现的时候，眼睛收到的比事实多。", means: "它代表雾、不确定，和只能小步走的时候。正位时，只排已经确定的下一步，不排大决定，不在看不清的时候改方向。螯虾上岸靠的是很多小动作，塔在远处，远的部分留给雾散的那天。逆位时雾还在，感觉里的危险比你知道的事实大得多，日历却已经按感觉排满：多一场确认的会，多一版以防万一，多问一个人免得后悔。读的时候把担心和事实分成两列。通常只有一对得上的那一条，值得排进今天。", up: "月亮的脸有一点不安，月光落在一条通向两座塔的路上。路边一狗一狼都朝月叫，水里一只螯虾正爬上岸。雾里看见的不一定是全貌，叫着的也不一定是威胁。今天步子要小。只排已经确定的下一步，不排大决定，不在看不清的时候改方向。按步骤走，按已经写下来的事实走。螯虾爬上岸需要很多小的动作。今天做那些小的。塔在远处，远的部分留给雾散的那天。" , rev: "雾还在，狗和狼还在叫，慌张把影子放大了。你感到的危险比你知道的事实多得多，日历却已经按感觉排满：多排一场会确认、多写一版以防万一、多问一个人免得后悔。把担心写成三条，每条旁边注明你实际知道的事实，不知道的留白。写完再决定哪一条要排进今天。通常只有一条值得动。其余的，是雾。留白的那两条，今天不排会、不排确认、不排备用方案。雾会自己慢慢薄，不必由你连夜把它驱散。" },
      { id: 19, name: "太阳", en: "Sun", kw: ["明朗", "做成", "被看见"], what: "太阳是第 19 张。一个孩子骑在白马上，没有盔甲，向日葵排在矮墙后面，太阳的脸是张开的，光没有遮挡。高塔之后是星星和月亮，到了太阳，事情可以就这样亮着。墙后的花已经长出来了，缺的是被该看见的人看见。", means: "它代表明朗、做成，和交到该到的地方。正位时，已经做好的部分不必再包一层解释。一次发送、一次短的展示、一份放到对方手里的结果，就让“我做完了”变成“它到了”。逆位时太阳还在，光太直的时候会刺眼。做成一件事，不必每一步都站到台前，也不必把过程再排成一场表演。读的时候看对方需要的是结果，还是你的表演。需要结果，就给结果。需要表演，多半是逆位，通知到即可。", up: "一个孩子骑在白马上，没有盔甲，向日葵排在墙后，太阳的脸是张开的。事情可以就这样亮着。已经做好的部分，不必再包一层解释。今天把它们拿给该看见的人：一次发送、一次短的展示、一份放到对方手里的结果。墙后面是花，花已经长出来了。让它被看见，是这张牌要的最后一步。看见之后，这件才算从“我做完了”变成“它到了该到的地方”。", rev: "太阳还在，向日葵还排着，光太直的时候会刺眼。做成一件事，不必每一步都站到台前，也不必把过程再排成一场表演。今天把完成收好，通知到该知道的人即可：一句结果、一个链接、一个已经结束的状态。不必再约一轮为了被看见而看见的展示。白马可以慢慢走。走到了，就下马。通知用结果，不用过程。过程留在你自己的记录里。对方需要知道的，是这件到了哪、还要不要他们做什么。" },
      { id: 20, name: "审判", en: "Judgement", kw: ["回应", "复盘", "召唤"], what: "审判是第 20 张，排在世界之前。天使在云上吹号，下面的人从棺中坐起，有大人也有孩子，张开手臂回应，远处是山。号角是短的。它不是要你把一生再讲一遍，是一个旧的自己在叫你，叫你把过去的经历算进现在的决定。这是循环合上之前的召唤。", means: "它代表回应、复盘，把做过的事写成接下来能用的句子。正位时，复盘要比“下次注意”具体：哪次成过，成在哪一个动作；哪次踩过，踩在哪一个没问的问题上。短可以，短要短在结论上，不能短到只有感想。逆位时号角已经响了，云还在，人还躺着装没听见。拖着的回复、没点头也没摇头的请求，都算听见了。读的时候看你的回答里有没有立场：做、不做，或改到哪一天。只有“收到”两个字，这张牌还没读完。", up: "天使在云上吹号，下面的人从棺中坐起，有大人也有孩子，张开手臂回应。远处是山。这是一个旧的自己在叫你，叫你把过去的经历算进现在的决定。今天做一次真正的复盘，比“下次注意”更具体：哪次成过，成在哪一个动作；哪次踩过，踩在哪一个没问的问题上。写成可以照着做的句子，放进接下来的安排里。号角是短的。复盘也可以短，短要短在结论上，不能短到只有感想。", rev: "号角已经响了，云还在，人还躺着装没听见。你听见了。那个拖着的回复、那个一直没点头也没摇头的请求、那段你知道该结束或该开始的话，都算听见。回应可以很短，只要是真的，真到对方知道你的立场。今天给这个回答。回答之后，这件从日程里消失，不再每天被你看见又滑过去。回答里带上立场：做、不做、或改到哪一天。只有“收到”两个字，号角还算没听见。" },
      { id: 21, name: "世界", en: "World", kw: ["完成", "合上", "下一圈"], what: "世界是第 21 张，大阿尔卡那的最后一张。人在一个用红绳系成的花环里起舞，四角是人、鹰、牛、狮，每个都在读自己的书。圆已经绕上了。愚者从 0 出发，走到这里，一个循环合上。合上本身是一件事，需要被承认，下一圈才算另一件，而不是这件事的尾巴。", means: "它代表完成、合上，以及可以另起的下一圈。正位时，把最后一件做完：发出去、归档、告诉别人“这件结束了”。结束的话说完整。剩下的时间可以空出来，空出来是完成的一部分。逆位时花环还差一口气，四角的书还开着。差的往往不是大工程，是一件你觉得不值得单独占时间的小事。它不单独占，就会挂在所有别的事后面。读的时候找那件还没做完的小事。找到了就做完，不新开，不扩展。", up: "人在花环里起舞，四角是人、鹰、牛、狮，每个都在读自己的书，花环用红绳系着，已经绕成一个圆。一个循环合上了。合上本身就是一件事，需要被承认。今天把最后一件做完：发出去、归档、告诉别人“这件结束了”。结束的话说完整，下一圈才算另一件，而不是这件事的尾巴。庆祝也可以很安静，安静到只是把文件夹合上，把这一天剩下的时间空出来。空出来，是完成的一部分。", rev: "花环还差一口气，四角的书还开着，舞也快跳完了。差的往往是你不肯收尾的那件小事：一个还没发的文件、一句还没说的结束、一个你觉得不值得单独占时间的步骤。它不单独占，就会一直挂在所有别的事后面。今天找出那一件，做完。不新开，不扩展范围，不顺便再加一个想法。收口即可。收口之后，这张牌才真的转成一个圆。做完若还想“顺便再加一点”，把那个想法写到明天的纸上，不要写进今天。今天的圆，到此为止。" }
    ];

    const now = new Date();
    const stage = document.getElementById("stage");
    const prompt = document.getElementById("prompt");
    const sheet = document.getElementById("sheet");
    const lead = document.getElementById("lead");
    const reshuffle = document.getElementById("reshuffle");
    const today = document.getElementById("today");
    const modeButtons = [...document.querySelectorAll(".modes [data-mode]")];

    const PLAN = {
      0: { up: ["开工", "push", "新开一件很小的事，只排第一步：写开头、发第一条，或约上第一次。这一天前后留白，别把日历填满。"], rev: ["先别开", "hold", "先别新开题。把已经开始、却停在半路的那件收一收，收到能接着做的状态。"] },
      1: { up: ["推进", "push", "手头的事收成一件，今天做到能拿给别人看。新工具先不找，会能推的就推。"], rev: ["收拢", "hold", "停掉一件这周其实没人在等的事，公开地划掉。剩下的那件才有整段时间。"] },
      2: { up: ["留白", "rest", "少排会，留一段没有人找你的时间。判断先让它自己浮上来，今天不必讲完。"], rev: ["做决定", "push", "判断已经清楚，今天写下来。可以先只给自己看，别再用“再看看”往后拖。"] },
      3: { up: ["照顾", "rest", "把一顿坐下来的饭、一段能睡着的时间、一封还没回的话排进今天，排在产出前面。"], rev: ["收回来", "hold", "别再往外填。从别人的事里拿回一段不必展示的时间，吃饭睡觉也算今天的安排。"] },
      4: { up: ["定规则", "push", "把一件事的边界说清楚：谁做、做到哪、什么时候交、什么不算在里面。说完就按这个排。"], rev: ["松一点", "hold", "放开一个你其实抓不住的细节。少管一处，把时间还给真正要你拍板的事。"] },
      5: { up: ["请教", "connect", "照着靠谱的做法走，或约一个真正做过的人问步骤。问完，把方法排进后面两天。"], rev: ["先问自己", "hold", "先确认这还是不是你认的规矩。认就照做，不认今天就改一条，并告诉会被影响到的人。"] },
      6: { up: ["做选择", "connect", "两个选项里今天选定一个，告诉相关的人。另一边从日历里拿掉。"], rev: ["别再拖", "hold", "给一个结论，哪怕是“先做这个，那个先停”。写下来发出去，免得明天还站在同一个岔路口。"] },
      7: { up: ["往前推", "push", "选定一边，把最重要的一件送到能交出去的那一步。今天少开会，多留做事的时间。"], rev: ["先对齐", "hold", "方向还没定，先别加速。今天只写下一句“往哪边”，这句话没有之前不排冲刺。"] },
      8: { up: ["稳住做", "push", "把那件难的事做完，催促和解释少排一点。声音放轻，格子留给做事本身。"], rev: ["承认累", "rest", "重要决定挪到明天，今天只留必须做的一小件。休息写明开始和结束，写进日程。"] },
      9: { up: ["自己做", "rest", "从会里撤出来，独自把一个问题想完，结论先写下来。今天少见人。"], rev: ["去说", "connect", "想完了就要告诉该知道的人。约一次短的说明：决定了什么，还没决定什么，需要对方做的那一件。"] },
      10: { up: ["顺势", "push", "别把日程按死，留一个真正空着的档，接那件突然来、又确实该接的事。"], rev: ["改习惯", "close", "重复出现的安排，今天换一种排法：换时间、换人，或直接拿掉。改完写进日历。"] },
      11: { up: ["算清楚", "close", "把谁做了什么、谁还欠哪一步写下来，再往下排。没写清的责任先不变成新承诺。"], rev: ["别找借口", "close", "先把自己的那笔账算完：哪件是你该做、却一直推出去的。那一件今天做。"] },
      12: { up: ["先暂停", "hold", "卡住的事先别排进展。把这件事倒过来重写一遍，看缺的是哪一块。"], rev: ["该决定", "push", "暂停够久了。今天给一个结论，“就这样做”或“这件停止”，写给相关的人。"] },
      13: { up: ["收尾", "close", "结束一件该结束的，告诉相关的人。空出来的时间先别立刻填满。"], rev: ["松手", "close", "还抓着的旧版本，今天放下：归档、关掉、说一句就到这里。"] },
      14: { up: ["放匀", "hold", "不适合走极端。深度做事、见面、休息交错开，让一天结束时还接得上明天。"], rev: ["别两头", "hold", "两头都排，哪头都做不完。今天只保留一头，另一头写明推迟到什么时候。"] },
      15: { up: ["少一次", "hold", "那个总在重复的安排，今天少一次。少完看自己还想不想回去。"], rev: ["说不", "push", "推掉一件你其实可以不做的事。拒绝要具体到哪一天、哪一件。"] },
      16: { up: ["别硬补", "hold", "前提已经不成立的安排，今天别再往上加会。先撤一件，再决定要不要重建。"], rev: ["先确认", "hold", "先分开“真的要改”和“只是太累”。今天不排大改，把担心写成三句，旁边注明事实。"] },
      17: { up: ["做远的", "push", "排一件对很久以后有用的小事，今天做完即可，不必立刻有回报。"], rev: ["今天就做", "push", "别只放在愿望里。发出去、存下来，或约一个时间，用今天的空档做完这一步。"] },
      18: { up: ["小步", "hold", "看不清的那天，只排已经确定的下一步。大决定、改方向，都先不排。"], rev: ["写下来", "hold", "把担心写成三条，每条旁边注明你实际知道的事实。写完，通常只有一条值得排进今天。"] },
      19: { up: ["拿出来", "push", "把已经做好的部分交给该看的人：一次发送、一次短的展示，或一份放到对方手里的结果。"], rev: ["不必演", "hold", "做成就好。通知到该知道的人即可，不必再排一场为了被看见的展示。"] },
      20: { up: ["复盘", "close", "把成在哪个动作、踩在哪个没问的问题上写下来，写成接下来能照着做的句子。"], rev: ["回一句", "connect", "拖着的回复今天给一个真实的回答。回答之后，这件从日程里消失。"] },
      21: { up: ["做完", "close", "把最后一件做完，把“这件结束了”说完整。剩下的时间可以空着，空着也算完成。"], rev: ["收尾", "close", "找出还没做完的那件小事，今天做完。不新开，不扩展，收口即可。"] }
    };

    let mode = "week";
    let phase = "idle";
    let fan = [];
    let picked = [];
    let token = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    today.textContent = `${now.getMonth() + 1}月${now.getDate()}日`;
    today.dateTime = now.toISOString().slice(0, 10);

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.mode;
        if (next === mode) return;
        mode = next;
        backToDeck();
      });
    });

    reshuffle.addEventListener("click", () => backToDeck(true));

    function wait(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    function formatDate(d) {
      return `${d.getMonth() + 1}月${d.getDate()}日 · 星期${"日一二三四五六"[d.getDay()]}`;
    }

    function backHTML() {
      return `<span class="card-back"></span>`;
    }

    function faceHTML(item) {
      const card = item.card;
      const orient = item.reversed ? "逆位" : "正位";
      const file = String(card.id).padStart(2, "0");
      return `<span class="card-face${item.reversed ? " is-rev" : ""}"><img src="cards/${file}.jpg" alt="${card.name}，${orient}" width="520" height="890" draggable="false"></span>`;
    }

    function explainParts(card, reversed) {
      return [
        ["这张牌", card.what],
        ["代表", card.means],
        ["解读", reversed ? card.rev : card.up]
      ];
    }

    function explainNode(card, reversed) {
      const box = document.createElement("div");
      box.className = "explain";
      explainParts(card, reversed).forEach(([label, text]) => {
        const p = document.createElement("p");
        p.className = "ex";
        const k = document.createElement("span");
        k.className = "ex-k";
        k.textContent = label;
        p.append(k, document.createTextNode(text));
        box.appendChild(p);
      });
      return box;
    }

    function setPrompt(text) {
      prompt.textContent = text;
      prompt.hidden = !text;
    }

    function render() {
      document.body.dataset.phase = phase;
      document.body.dataset.mode = mode;
      modeButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.mode === mode ? "true" : "false");
      });
      document.getElementById("title").textContent = mode === "week" ? "一周排期" : mode === "three" ? "抽三张" : "抽一张";
      document.title = mode === "week" ? "一周排期 · 夜牌" : "抽塔罗 · 夜牌";
      const days = weekDays(now);
      const range = `${days[0].date.getMonth() + 1}月${days[0].date.getDate()}日–${days[6].date.getMonth() + 1}月${days[6].date.getDate()}日`;
      lead.innerHTML = mode === "week"
        ? `本周 ${range}。<br>七张牌从周一排到周日，看哪天推进、哪天收尾。`
        : mode === "one"
          ? "二十二张大牌。<br>正位是顺势，逆位是这股劲偏了。"
          : "按你挑的顺序，<br>排成过去、现在、未来。";
      if (phase === "idle") setPrompt("");
      else if (phase === "shuffling") setPrompt("洗牌");
      else if (phase === "picking") {
        setPrompt(mode === "one" ? "滑动，选一张" : `选${POS[picked.length]}`);
      } else setPrompt("");
      reshuffle.hidden = phase !== "picking";
      if (phase === "idle") renderDeck();
      else if (phase !== "shuffling") renderSpread();
    }

    function renderDeck() {
      const stack = [4, 3, 2, 1, 0].map((i) => `<span class="deck-card" style="--i:${i}">${backHTML()}</span>`).join("");
      const caption = mode === "week" ? "排开这一周" : "轻触洗牌";
      stage.innerHTML = `<button class="deck" type="button" aria-label="${caption}"><span class="deck-stack">${stack}</span><span class="pool" aria-hidden="true"></span><span class="deck-caption">${caption}</span></button>`;
      stage.querySelector(".deck").addEventListener("click", onShuffle);
    }

    async function onShuffle() {
      if (phase !== "idle") return;
      const my = ++token;
      phase = "shuffling";
      document.body.dataset.phase = phase;
      setPrompt("洗牌");
      reshuffle.hidden = true;
      const layers = [...stage.querySelectorAll(".deck-card")];
      const spots = [[-78, -10, -16], [84, 8, 15], [-40, 36, -8], [52, -32, 11], [2, -52, 3]];
      layers.forEach((el, i) => {
        const [x, y, r] = spots[i] || spots[0];
        el.style.transitionDelay = reduceMotion ? "0ms" : `${i * 35}ms`;
        el.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`;
      });
      await wait(reduceMotion ? 20 : 760);
      if (my !== token) return;
      layers.forEach((el, i) => {
        el.style.transitionDelay = "0ms";
        el.style.transform = `translateY(${-(4 - i) * 5}px)`;
      });
      await wait(reduceMotion ? 20 : 420);
      if (my !== token) return;
      fan = deal(mode === "week" ? 7 : 6);
      picked = [];
      if (mode === "week") {
        const days = weekDays(now);
        fan.forEach((item, i) => {
          item.chosen = true;
          item.day = days[i];
          item.place = days[i].name;
          const plan = item.reversed ? PLAN[item.card.id].rev : PLAN[item.card.id].up;
          item.tag = plan[0];
          item.pace = plan[1];
          item.plan = plan[2];
          item.read = item.reversed ? item.card.rev : item.card.up;
        });
        picked = fan.slice();
        phase = "reading";
        render();
        return;
      }
      phase = "picking";
      render();
    }

    function weekDays(anchor) {
      const start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
      const weekday = start.getDay();
      start.setDate(start.getDate() + (weekday === 0 ? -6 : 1 - weekday));
      const roles = [["周一", "起势"], ["周二", "行动"], ["周三", "转折"], ["周四", "稳住"], ["周五", "连结"], ["周六", "休息"], ["周日", "收束"]];
      return roles.map(([name, role], i) => {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        return { name, role, date };
      });
    }

    function sameDay(a, b) {
      return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }

    function weekSummary(items) {
      const buckets = { push: [], connect: [], close: [], hold: [], rest: [] };
      const labels = { push: "可推进", connect: "适合见面", close: "适合收尾", hold: "少排会", rest: "留白" };
      items.forEach((item) => buckets[item.pace].push(item.day.name));
      return ["push", "connect", "close", "hold", "rest"]
        .filter((key) => buckets[key].length)
        .map((key) => `${labels[key]}：${buckets[key].join("、")}`)
        .join("\n");
    }

    function deal(n) {
      const pool = CARDS.slice();
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, n).map((card, index) => ({
        card,
        index,
        reversed: Math.random() < 0.22,
        chosen: false,
        revealed: false,
        place: "",
        tilt: (index - (n - 1) / 2) * 1.5
      }));
    }

    function renderSpread() {
      const prev = stage.querySelector(".fan-scroll");
      const prevLeft = prev ? prev.scrollLeft : null;
      const host = Math.min(stage.clientWidth || 440, 440);
      const cardW = Math.round(Math.min(108, Math.max(88, (host - 28) / 3.45)));
      stage.style.setProperty("--card-w", `${cardW}px`);
      stage.replaceChildren();

      const spread = document.createElement("div");
      spread.className = "spread";

      if (mode === "week") {
        renderWeek(spread);
        stage.appendChild(spread);
        requestAnimationFrame(() => {
          stage.querySelectorAll("[data-fresh]").forEach((el) => el.classList.add("is-flipped"));
          fan.forEach((item) => { item.revealed = true; });
        });
        return;
      }

      if (mode === "three") {
        const slots = document.createElement("div");
        slots.className = "slots";
        POS.forEach((label, i) => {
          const slot = document.createElement("div");
          const filled = picked[i];
          slot.className = "slot" + (!filled && i === picked.length && phase === "picking" ? " is-next" : "");
          const name = document.createElement("span");
          name.className = "slot-label";
          name.textContent = label;
          slot.appendChild(name);
          if (filled) slot.appendChild(mountCard(filled));
          else {
            const ghost = document.createElement("span");
            ghost.className = "slot-ghost";
            slot.appendChild(ghost);
          }
          slots.appendChild(slot);
        });
        spread.appendChild(slots);
      }

      if (mode === "one" && picked[0]) {
        const hero = document.createElement("div");
        hero.className = "hero";
        const name = document.createElement("span");
        name.className = "slot-label";
        name.textContent = "今日";
        hero.appendChild(name);
        hero.appendChild(mountCard(picked[0]));
        spread.appendChild(hero);
      }

      const remain = fan.filter((item) => !item.chosen);
      if (phase === "picking" && remain.length) {
        const scroller = document.createElement("div");
        scroller.className = "fan-scroll";
        const row = document.createElement("div");
        row.className = "fan";
        remain.forEach((item) => row.appendChild(mountCard(item, true)));
        scroller.appendChild(row);
        scroller.addEventListener("wheel", (event) => {
          if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            scroller.scrollLeft += event.deltaY;
            event.preventDefault();
          }
        }, { passive: false });
        spread.appendChild(scroller);
        requestAnimationFrame(() => {
          if (prevLeft == null) scroller.scrollLeft = Math.max(0, (scroller.scrollWidth - scroller.clientWidth) / 2);
          else scroller.scrollLeft = prevLeft;
        });
      }

      stage.appendChild(spread);
      requestAnimationFrame(() => {
        stage.querySelectorAll("[data-fresh]").forEach((el) => el.classList.add("is-flipped"));
        fan.forEach((item) => {
          if (item.chosen) item.revealed = true;
        });
      });
    }

    function renderWeek(spread) {
      const rangeStart = picked[0].day.date;
      const rangeEnd = picked[6].day.date;
      const range = document.createElement("p");
      range.className = "week-range";
      range.textContent = `${rangeStart.getMonth() + 1}月${rangeStart.getDate()}日 – ${rangeEnd.getMonth() + 1}月${rangeEnd.getDate()}日`;
      const sum = document.createElement("p");
      sum.className = "week-sum";
      sum.textContent = weekSummary(picked);
      spread.append(range, sum);
      const list = document.createElement("ol");
      list.className = "week";
      const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      picked.forEach((item, index) => {
        const row = document.createElement("li");
        const past = item.day.date < todayDate;
        const current = sameDay(item.day.date, todayDate);
        row.className = "day" + (current ? " is-today" : "") + (past ? " is-past" : "");
        const card = mountCard(item);
        card.style.setProperty("--delay", `${index * 80}ms`);
        const copy = document.createElement("div");
        const head = document.createElement("div");
        head.className = "day-head";
        head.innerHTML = `<span class="day-name">${item.day.name}</span><span class="day-date">${item.day.date.getMonth() + 1}/${item.day.date.getDate()}</span>${current ? `<span class="day-badge">今天</span>` : ""}${past ? `<span class="day-badge">已过</span>` : ""}<span class="day-role">${item.day.role}</span>`;
        const tag = document.createElement("p");
        tag.className = "day-tag";
        tag.textContent = item.tag;
        const who = document.createElement("p");
        who.className = "day-cardname";
        who.textContent = `${item.card.name} · ${item.reversed ? "逆位" : "正位"}`;
        const plan = document.createElement("p");
        plan.className = "day-plan";
        plan.textContent = item.plan;
        copy.append(head, tag, who);
        row.append(card, copy, explainNode(item.card, item.reversed), plan);
        list.appendChild(row);
      });
      const actions = document.createElement("div");
      actions.className = "week-actions";
      actions.innerHTML = `<button type="button" class="ghost" id="copy">复制排期</button><button type="button" class="again" id="again">再排一次</button>`;
      spread.append(list, actions);
      actions.querySelector("#again").addEventListener("click", () => backToDeck());
      actions.querySelector("#copy").addEventListener("click", onCopy);
    }

    function mountCard(item, inFan) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card";
      btn.style.setProperty("--r", inFan ? `${item.tilt}deg` : "0deg");
      btn.setAttribute("aria-label", item.chosen ? `${item.place}，${item.card.name}` : "未翻开的牌");
      if (item.revealed) btn.classList.add("is-flipped");
      if (item.chosen && !item.revealed) btn.dataset.fresh = "1";
      btn.innerHTML = `<span class="card-inner">${backHTML()}${faceHTML(item)}</span>`;
      if (inFan) btn.addEventListener("click", () => choose(item.index));
      return btn;
    }

    function choose(index) {
      if (phase !== "picking") return;
      const item = fan.find((entry) => entry.index === index);
      if (!item || item.chosen) return;
      item.chosen = true;
      item.place = mode === "one" ? "今日" : POS[picked.length];
      picked.push(item);
      const done = picked.length >= (mode === "one" ? 1 : 3);
      if (done) phase = "reading";
      render();
      if (!done) return;
      const my = token;
      wait(reduceMotion ? 40 : 780).then(() => {
        if (my !== token || phase !== "reading") return;
        openSheet();
      });
    }

    function openSheet() {
      const blocks = picked.map((item) => {
        const orient = item.reversed ? "逆位" : "正位";
        const body = explainParts(item.card, item.reversed)
          .map(([label, text]) => `<p class="ex"><span class="ex-k">${label}</span>${text}</p>`)
          .join("");
        return `<section class="reading"><p class="rk">${item.place} · ${orient}</p><h3>${item.card.name}<span>${item.card.en}</span></h3><p class="rkws">${item.card.kw.join(" · ")}</p><div class="explain">${body}</div></section>`;
      }).join("");
      const note = mode === "three" ? `<p class="sheet-note">从过去读到未来。</p>` : "";
      sheet.innerHTML = `<div class="handle"></div><p class="sheet-date">${formatDate(now)}</p>${note}${blocks}<p class="sheet-foot">牌面是一种对照，决定仍在你这边。</p><div class="sheet-actions"><button type="button" class="ghost" id="copy">复制牌面</button><button type="button" class="again" id="again">再洗一副</button></div>`;
      sheet.hidden = false;
      const showSheet = () => sheet.classList.add("is-open");
      requestAnimationFrame(() => requestAnimationFrame(showSheet));
      setTimeout(showSheet, 80);
      document.getElementById("again").addEventListener("click", () => backToDeck(true));
      document.getElementById("copy").addEventListener("click", onCopy);
    }

    function closeSheet() {
      sheet.classList.remove("is-open");
      sheet.hidden = true;
      sheet.innerHTML = "";
    }

    function backToDeck() {
      token += 1;
      phase = "idle";
      fan = [];
      picked = [];
      closeSheet();
      render();
      window.scrollTo(0, 0);
    }

    function readingText() {
      if (mode === "week") {
        const lines = picked.map((item) => {
          const orient = item.reversed ? "逆位" : "正位";
          const date = `${item.day.date.getMonth() + 1}/${item.day.date.getDate()}`;
          const body = explainParts(item.card, item.reversed).map(([label, text]) => `${label}：${text}`).join("\n");
          return `${item.day.name} ${date} · ${item.day.role}\n${item.card.name}（${orient}）· ${item.tag}\n${body}\n${item.plan}`;
        }).join("\n\n");
        return `一周排期 · ${formatDate(now)}\n${weekSummary(picked)}\n\n${lines}`;
      }
      const body = picked.map((item) => {
        const orient = item.reversed ? "逆位" : "正位";
        const body = explainParts(item.card, item.reversed).map(([label, text]) => `${label}：${text}`).join("\n");
        return `${item.place} · ${item.card.name}（${orient}）\n${body}`;
      }).join("\n\n");
      return `夜牌 · ${formatDate(now)}\n\n${body}`;
    }

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        area.remove();
        return ok;
      }
    }

    async function onCopy() {
      const btn = document.getElementById("copy");
      const ok = await copyText(readingText());
      if (!btn) return;
      btn.textContent = ok ? "已复制" : "长按复制";
      setTimeout(() => {
        if (btn.isConnected) btn.textContent = mode === "week" ? "复制排期" : "复制牌面";
      }, 1600);
    }

    let lastW = window.innerWidth;
    window.addEventListener("resize", () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      if (phase === "picking" || phase === "reading") render();
    });

    render();
  
