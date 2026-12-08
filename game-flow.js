(function(){
 'use strict';
 var game=document.getElementById('player-game'); if(!game)return;
 var config={posts:[
  {tag:'娱乐新闻 / 01',title:'现场直击：百亿豪门世纪婚礼！',body:'爱非尔酒店包下整座海岛，邀请半个名流圈。新郎陈奕舟与许嘉昕的婚礼，终于揭开神秘面纱。',mediaType:'image',mediaUrl:'assets/wedding-news-hero.png',gallery:['assets/wedding-news-hero.png','assets/wedding-groom-thumb.jpg','assets/wedding-bride-thumb.jpg','assets/wedding-kiss-thumb.jpg'],featureGallery:true,slice:true,sliceNo:1,storyType:'image',scene:'爱非尔酒店—婚礼花园 · 日 · 外',script:'娱乐记者 VO：什么叫真正的世纪婚礼？包下整座海岛，邀请半个名流圈，把自家酒店变成婚礼现场！'},
  {tag:'财经新闻 / 02',title:'爱非尔集团：从一座楼盘到百亿帝国',body:'从一座住宅楼盘到市值百亿的商业帝国，爱非尔集团的发展史几乎就是中国房地产黄金时代的一个缩影。',mediaType:'video',mediaUrl:'https://res.cloudinary.com/s1rf6pz1/video/upload/v1796749525/finance-news-slice-02-20261124.mp4',slice:true,sliceNo:2,storyType:'video',scene:'财经新闻演播厅 · 日 · 内',script:'财经博主：从一座住宅楼盘，到一个市值百亿的商业帝国，爱非尔集团的发展史，几乎就是中国房地产黄金时代的一个缩影。\n\n财经博主（VO）：如今，旗下的爱非尔酒店已经遍布全球八个国家，成为集团最具辨识度的商业名片。陈梦雄的身价也一路水涨船高，跻身国内顶级富豪行列。\n\n财经博主（VO）：至于爱非尔这个名字的由来，相信不少网友都刷到过陈梦雄的这段经典采访。\n\n△不同地域的高端度假酒店空镜混剪：热带海岛上的无边泳池、欧洲古典建筑风格的酒店、雪山脚下的度假别墅。'},
  {tag:'明星粉丝向 / 03',title:'豪门爱情：马尔科的偏爱，藏都藏不住！',body:'婚礼现场的一个亲吻被慢放，甜蜜的偶像剧 BGM 响起：下意识的靠近、满眼都是她，结婚多年依旧热恋。',mediaType:'image',mediaUrl:'assets/celebrity-fan-edit.png',gallery:['assets/celebrity-fan-edit.png','assets/marco-meiyun-moment-1.jpg','assets/marco-meiyun-moment-2.jpg','assets/marco-meiyun-moment-3.jpg'],featureGallery:true,romanticGallery:true,slice:true,sliceNo:3,storyType:'image',scene:'爱非尔酒店—婚礼合影处 · 日 · 外',script:'△马尔科在婚礼现场亲吻陈美云脸颊的镜头被慢放。\n\n△甜蜜的偶像剧BGM响起。\n\n【下意识的靠近】\n【满眼都是她】\n【结婚多年依旧热恋】\n\n字幕放大：【没有她，就没有今天的我！】\n\n互动操作：上滑'},
  {tag:'娱乐新闻 / 04',title:'扒一扒陈家婚礼上的顶级名媛！',body:'Linda压轴亮相，沈家兄妹成双出现，真正抢走红毯的却是突然现身的林曼曼。她不只认识新娘，还把陈家二公子一起拉进自拍——这位新面孔到底什么来头？',mediaType:'video',mediaUrl:'assets/red-carpet-lin-manman-20261124.mov',slice:true,sliceNo:4,storyType:'video',scene:'爱非尔酒店—婚礼合影处 · 日 · 外',script:'时尚博主 VO：今天最让我好奇的，是这位美女。但是翻遍以往的名媛聚会，好像很少见到这张脸。\n\n林曼曼：宝贝，新婚快乐！你今天也太美了吧！\n许嘉昕：谢谢！你今天也好漂亮。\n林曼曼：姐夫也一起来呀！\n\n时尚博主 VO：看起来跟陈家二公子和新娘都相当熟悉。有没有认识这位小姐姐的朋友？评论区给我科普一下！'},
  {"tag":"娱乐新闻 / 05","title":"陈家全家福藏了多少瓜？新郎神情微妙，这只狗为何必须入镜？","body":"婚礼上笑容满面的陈奕舟，到了全家福环节，神情却让网友反复放大。\n\n陈梦雄的现任妻子梁婉清，与原配所生的长女陈美云罕见同框。更有现场宾客透露：陈美云坚持让怀里的小狗一起拍全家福。\n\n一张合影，三个疑点。是网友想多了，还是这张全家福真有故事？","mediaType":"image","mediaUrl":"assets/family-news-hero.jpg","gallery":["assets/family-news-hero.jpg","assets/family-meiyun-dog.jpg","assets/family-wanqing.jpg","assets/family-yizhou.jpg"],"galleryAlts":["陈家全家福：新郎、梁婉清、陈美云及小狗的现场报道","陈美云抱着戴粉色帽子和墨镜的小狗","梁婉清在婚礼合影区的单人照片","陈奕舟拍摄全家福时的神情"],"featureGallery":true,"commentRevision":1,"slice":true,"sliceNo":5,"storyType":"image","scene":"爱非尔酒店—婚礼合影区 · 日 · 外","script":"新郎全程笑容满面，唯独在拍摄全家福的时候，表情有些耐人寻味。\n\n陈梦雄的现任妻子梁婉清，与原配所生的长女陈美云，更是罕见同框。\n\n最有意思的是，据现场宾客透露，陈美云坚持要让这只狗参加陈家的全家福。为什么呢？"},
  {tag:'社会新闻 / 06',title:'突发！爱非尔集团创始人陈梦雄离奇身亡，世纪婚礼变命案！',body:'警车停在酒店大堂，警方拉起警戒线。两个警察钻进警戒线进入酒店，婚礼现场转为命案现场。',mediaType:'video',mediaUrl:'assets/social-news-slice-06.mov',slice:true,sliceNo:6,storyType:'video',scene:'爱非尔酒店门口 · 日 · 外',script:'△警车停在酒店大堂，警方拉起警戒线。\n\n△画面下方出现标题：【突发！爱非尔集团创始人陈梦雄离奇身亡，世纪婚礼变命案！】\n\n社会新闻主播：本台最新消息，爱非尔集团创始人陈梦雄，于今日凌晨被发现死于旗下酒店套房内。就在昨日，陈家刚刚在该酒店为二公子陈奕舟举办婚礼。目前，警方已介入调查，具体死因尚未公布。\n\n△一胖一瘦两个警察钻进警戒线，进入酒店。\n\n△黑屏。'},
 ],storyVideo:'assets/sim-meiyun.mp4',storyTitle:'序章：入住之前',storyCopy:'视频结束后，前往监控室确认一段被删掉的时间。'};
 var characterMontages={meiyun:{index:1,name:'陈美云',role:'THE HOST / 03',title:'豪门捉奸',video:'assets/character-pv-meiyun.mp4',scene:'陈美云 · 命案发生前',script:'进入陈美云的视角，重历婚礼前后那段没有被公开的私人时间。'},manman:{index:2,name:'林曼曼',role:'THE WITNESS / 02',title:'名媛上位',video:'assets/character-pv-manman-20261124.mp4',scene:'林曼曼 · 命案发生前',script:'进入林曼曼的视角，看看她如何走进名媛圈，也看看她究竟看见了什么。'},marco:{index:3,name:'马尔科',role:'PERSON 02',title:'赘婿翻身',video:'assets/character-pv-marco-v2.mp4',scene:'马尔科 · 命案发生前',script:'进入马尔科的视角，重历他从被忽视到站上婚礼中心的那段经历。'}};
 var viewed=new Set(), currentPost=null, activeFeedTab='recommend', activeChannel='recommend', searchQuery='', socialState=loadSocial(), characterFocus='marco', characterFocusTimer=null, caseAudioContext=null, characterCycleOrder=['marco','meiyun','manman'], characterNetworkSlots={marco:{marco:240,meiyun:384,manman:96},meiyun:{marco:96,meiyun:240,manman:384},manman:{marco:384,meiyun:96,manman:240}};
 var openComments=new Set(), commentDrafts={};
 var featuredCommentSeeds=[
  [{name:'瓜田观察员',text:'百亿婚礼的预算，应该够把热搜包场了吧？',pinned:true},{name:'海岛信号',text:'新郎笑得很标准，像刚签完一份不能反悔的合同。'},{name:'现场路人甲',text:'“他们应该不会贫穷吧？”建议列入婚礼祝词教材。'}],
  [{name:'财经显微镜',text:'别人去巴黎看铁塔，陈总去巴黎看商业模型。',pinned:true},{name:'接班人研究所',text:'接班人悬念比股价还刺激。'},{name:'董事会外卖员',text:'长女和独子都在镜头里，只有董事会笑不出来。'}],
  [{name:'嗑学家不睡觉',text:'这个吻的甜度，已经超过婚礼蛋糕了。',pinned:true},{name:'现场路人甲',text:'马尔科看老婆像看续命药，粉丝先别报警。'},{name:'嗑糖观察站',text:'结婚多年还在营业？这营业我愿意续费。'}],
  [{name:'红毯前排',text:'她不是抢红毯，她是在替红毯找主角。',pinned:true},{name:'娱乐放大镜',text:'新娘：谢谢你来参加婚礼；镜头：谢谢你来接管热搜。'},{name:'林林总总',text:'能和新娘姐夫直接自拍，这熟悉程度不止是宾客。'}],
  [],
  [{name:'夜班新闻眼',text:'昨天撒花瓣，今天拉警戒线，婚礼流程升级得太快。',pinned:true},{name:'路过的侦探',text:'这条热搜的反转速度，连酒店电梯都追不上。'},{name:'热搜加班族',text:'先别急着猜凶手，评论区已经替警方加班了。'}]
 ];
 var commentSeeds=[
  [{name:'瓜田观察员',text:'这场婚礼的宾客名单，比新人还值得细看。'},{name:'海岛信号',text:'包下整座岛也太夸张了吧，谁能扒到酒店报价？'}],
  [{name:'财经显微镜',text:'从卖房子到卖梦想，这段采访现在看还是很会说。'},{name:'接班人研究所',text:'长女和独子，评论区先押一票。'}],
  [{name:'嗑学家不睡觉',text:'这个眼神真的不像营业，马尔科藏不住了。'},{name:'现场路人甲',text:'镜头扫到他们的时候，全场都在笑。'}],
  [{name:'红毯前排',text:'这位新面孔是谁？造型和气场都太会抢镜。'},{name:'林林总总',text:'她跟新娘熟到可以直接拿手机自拍，关系不一般。'}],
  [{"name":"全家福放大镜","text":"别人看新人，我已经把这张合影放大了八遍。每个人的表情都值得单独开一帖。"},{"name":"婚礼前排吃瓜","text":"新郎前面的照片都在笑，怎么到全家福反而这么严肃？摄影师到底说了什么。"},{"name":"冷静一点先","text":"拍合照连拍几十张，截到一张没笑的也正常吧，先别直接判姐弟不和。"},{"name":"小狗才是主角","text":"帽子、墨镜、蕾丝裙，一整套！这位嘉宾显然是认真准备过的。"},{"name":"豪门关系课代表","text":"捋一下：梁婉清是陈梦雄的现任妻子，陈美云是原配的长女。难怪大家都盯着这次同框。"},{"name":"路过花园","text":"两个人都笑得很得体，但看完标题再看照片，总觉得气氛有点微妙。"},{"name":"只想看狗狗","text":"狗狗：我不懂什么豪门，我只知道今天必须有我的位置。"},{"name":"细节收藏家","text":"真正让我好奇的是“坚持”这两个字。带狗来婚礼不奇怪，为什么一定要进全家福？"},{"name":"合影不要过度解读","text":"也可能她就把狗当家人啊。宠物进全家福这件事，我完全能理解。"},{"name":"瓜田值夜班","text":"主图看表情，小图看细节，这条信息量比整场婚礼通稿还大。"},{"name":"礼服观察员","text":"陈美云的紫色和梁婉清的绿色都很抢眼，放在同一张合影里确实很难不注意。"},{"name":"等等现场后续","text":"有没有连续拍摄的现场画面？单张照片看不出前因后果，蹲一个后续。"},{"name":"截图存档中","text":"先把原图存下来。豪门全家福这种东西，总是越往后看越有意思。"},{"name":"今天也在吃瓜","text":"从新郎表情看到两位女主人，最后发现评论区已经被小狗拿下了。"}],
  [{name:'夜班新闻眼',text:'婚礼刚结束就出事？这条热搜今晚肯定爆。'},{name:'路过的侦探',text:'先别急着下结论，等警方通报。'}]
 ];
 featuredCommentSeeds[4]=commentSeeds[4].map(function(c,i){return Object.assign({},c,{pinned:i===0})});
 function loadSocial(){return {}}
 function saveSocial(){return true}
 function resetFeedSession(){socialState={};viewed.clear();openComments.clear();commentDrafts={};searchQuery='';activeChannel='recommend';activeFeedTab='recommend';updateSearchInput();updateSearchHint();updateFeedNav();game.querySelectorAll('video').forEach(function(v){v.pause()});try{localStorage.removeItem('affair-player-social')}catch(e){}}
 function socialFor(index,p){
  var s=socialState[index]||{},currentCounts=s.countsVersion===2;
  var likes=Number(p.likes)||[186492,84326,268719,127853,356284,689431][index]||186492;
  var favorites=Number(p.favorites)||[28417,16382,46927,21836,58743,94218][index]||28417;
  var shares=Number(p.shares)||[16384,9827,24718,11369,38642,127864][index]||16384;
  var comments=Array.isArray(s.comments)?s.comments:(Array.isArray(p.comments)?p.comments:(commentSeeds[index]||[]));
  if(p.commentRevision&&s.commentRevision!==p.commentRevision)comments=(Array.isArray(p.comments)?p.comments:(commentSeeds[index]||[])).concat(comments.filter(function(c){return c.name==='你'}));
  return {countsVersion:2,commentRevision:p.commentRevision||0,liked:!!s.liked,favorited:!!s.favorited,
   likes:currentCounts&&Number.isFinite(s.likes)?s.likes:likes+(s.liked?1:0),
   favorites:currentCounts&&Number.isFinite(s.favorites)?s.favorites:favorites+(s.favorited?1:0),
   shares:currentCounts&&Number.isFinite(s.shares)?s.shares:shares+(Number.isFinite(s.shares)?Math.max(0,s.shares-([18,41,7,11,22,9][index]||0)):0),
   commentCount:(Number(p.commentCount)||[12846,6972,18539,8647,23716,56892][index]||12846)+comments.filter(function(c){return c.name==='你'}).length,
   comments:comments};
 }
 function formatSocialCount(value){return value>=10000?(value/10000).toFixed(1).replace(/\.0$/,'')+'万':String(value);}
 function featuredComments(index,s){
  var curated=(featuredCommentSeeds[index]||[]).map(function(c){return Object.assign({featured:true},c)});
  var own=(s.comments||[]).filter(function(c){return c.name==='你'}).slice(-1).map(function(c){return Object.assign({},c,{own:true})});
  return curated.concat(own);
 }


 function normalizeSearch(value){return String(value||'').toLowerCase().replace(/[＃#，。！？、：；“”‘’（）()【】\[\]《》]/g,' ').trim();}
 function searchMatches(p,index){if(!searchQuery)return true;var haystack=normalizeSearch([p.title,p.body,p.tag,p.user,p.source,p.location].concat(socialFor(index,p).comments.map(function(c){return c.name+' '+c.text})).join(' ')),query=normalizeSearch(searchQuery),aliases={'陈家世纪婚礼':'婚礼','林曼曼抢红毯':'林曼曼','陈梦雄身价':'陈梦雄','马尔科婚礼现场':'马尔科','全家福站位':'全家福'};if(aliases[query])return haystack.indexOf(aliases[query])>-1;return query.split(/\s+/).filter(Boolean).every(function(token){return haystack.indexOf(token)>-1});}
 function updateSearchInput(){var input=game.querySelector('#feed-search-input');if(input&&input.value!==searchQuery)input.value=searchQuery;}
 function updateSearchHint(){var hint=game.querySelector('#search-hint');if(!hint)return;hint.textContent=searchQuery?'已在大喇叭公开档案中筛选：'+searchQuery+'（仅限本地剧情线索）':'仅搜索大喇叭公开档案：试试“婚礼”“马尔科”或“全家福”。';}
 function applySearch(value){searchQuery=String(value||'').trim();updateSearchInput();activeChannel='recommend';activeFeedTab='recommend';updateFeedNav();renderPosts();updateSearchHint();showNotice(searchQuery?'已筛选公开线索：'+searchQuery:'已清除线索筛选');}
 function readConfig(){try{var saved=JSON.parse(localStorage.getItem('affair-player-config')||'null');if(saved){var fallbackPosts=config.posts;config=Object.assign(config,saved);config.posts=(Array.isArray(config.posts)?config.posts:[]).slice(0,6);if(Array.isArray(saved.posts)&&saved.posts.length){config.posts=saved.posts.map(function(p,i){var merged=Object.assign({},fallbackPosts[i]||{},p);return merged}).concat(fallbackPosts.slice(saved.posts.length)).slice(0,6)}}}catch(e){};var updatedFinance=config.posts&&config.posts[1];if(updatedFinance){updatedFinance.mediaUrl='https://res.cloudinary.com/s1rf6pz1/video/upload/v1796749525/finance-news-slice-02-20261124.mp4';updatedFinance.mediaType='video';updatedFinance.storyType='video';delete updatedFinance.mediaAssetId;}var updatedRedCarpet=config.posts&&config.posts[3];if(updatedRedCarpet){updatedRedCarpet.mediaUrl='assets/red-carpet-lin-manman-20261124.mov';updatedRedCarpet.mediaType='video';updatedRedCarpet.storyType='video';delete updatedRedCarpet.mediaAssetId;}var redCarpet=config.posts&&config.posts[3],oldRedCarpetBody='林曼曼突然抢走红毯镜头。她和许嘉昕、陈奕舟的关系，比镜头里看上去更熟。';if(redCarpet&&(redCarpet.body===oldRedCarpetBody||redCarpet.mediaUrl==='assets/sim-manman.mp4')){if(!redCarpet.mediaAssetId||redCarpet.mediaUrl==='assets/sim-manman.mp4')redCarpet.mediaUrl='assets/red-carpet-lin-manman-20261124.mov';redCarpet.title='扒一扒陈家婚礼上的顶级名媛！';redCarpet.body='Linda压轴亮相，沈家兄妹成双出现，真正抢走红毯的却是突然现身的林曼曼。她不只认识新娘，还把陈家二公子一起拉进自拍——这位新面孔到底什么来头？';redCarpet.script='时尚博主 VO：今天最让我好奇的，是这位美女。但是翻遍以往的名媛聚会，好像很少见到这张脸。\n\n林曼曼：宝贝，新婚快乐！你今天也太美了吧！\n许嘉昕：谢谢！你今天也好漂亮。\n林曼曼：姐夫也一起来呀！\n\n时尚博主 VO：看起来跟陈家二公子和新娘都相当熟悉。有没有认识这位小姐姐的朋友？评论区给我科普一下！';}}
 function showScreen(name){game.querySelectorAll('.story-screen').forEach(function(s){s.classList.toggle('active',s.dataset.screen===name)});var feed=game.querySelector('.feed-screen');if(feed)feed.style.display=name==='feed'?'block':'none';}
 function galleryMarkup(p){
  var src=p.mediaUrl||'',items=Array.isArray(p.gallery)&&p.gallery.length?p.gallery:Array(9).fill(src),galleryClass=p.featureGallery?'post-gallery feature-gallery':'post-gallery';
  if(p.romanticGallery)galleryClass+=' romantic-gallery';
  var captions=['下意识的靠近','偏爱藏不住','满眼都是她'];
  return '<div class="'+galleryClass+'">'+items.slice(0,p.featureGallery?4:9).map(function(item,i){
   var img='<img data-feed-media="'+escapeHtml(item||src)+'" src="'+escapeHtml(item||src)+'" alt="'+escapeHtml(p.galleryAlts&&p.galleryAlts[i]?p.galleryAlts[i]:(p.romanticGallery&&i?captions[i-1]:(p.title||'帖子素材')+' '+(i+1)))+'" loading="lazy">';
   if(p.romanticGallery&&i)return '<figure class="romance-shot romance-shot-'+i+'">'+img+'</figure>';
   return img;
  }).join('')+'</div>';
 }
 function mediaMarkup(p,detail){var src=p.mediaUrl||'';if(!src)return '<div class="media-placeholder"><span>NO MEDIA / 待上传素材</span></div>';if(p.mediaType==='video'){if(detail)return '<div class="post-video-wrap detail-video-wrap"><video src="'+escapeHtml(src)+'" controls playsinline preload="metadata"></video></div>';return '<div class="post-video-wrap" data-video-wrap><video src="'+escapeHtml(src)+'" muted loop autoplay playsinline preload="metadata"></video><button class="post-video-sound" type="button" data-video-control data-video-sound aria-label="开启声音" aria-pressed="false">🔇 <span>开启声音</span></button><span class="post-video-time" data-video-time>00:00 / 00:00</span><input class="post-video-progress" data-video-control data-video-progress type="range" min="0" max="100" value="0" step="0.1" aria-label="视频播放进度"><span class="media-play">▶</span></div>';}return detail?'<img src="'+escapeHtml(src)+'" alt="'+escapeHtml(p.title||'帖子素材')+'">':galleryMarkup(p);}
 function formatVideoTime(value){var total=Math.max(0,Math.floor(Number(value)||0)),minutes=Math.floor(total/60),seconds=String(total%60).padStart(2,'0');return String(minutes).padStart(2,'0')+':'+seconds;}
 function bindVideoPreviews(root){root.querySelectorAll('[data-video-wrap]').forEach(function(wrap){var video=wrap.querySelector('video'),sound=wrap.querySelector('[data-video-sound]'),progress=wrap.querySelector('[data-video-progress]'),time=wrap.querySelector('[data-video-time]');if(!video||!sound||!progress)return;var sync=function(){var duration=Number.isFinite(video.duration)?video.duration:0;progress.value=duration?(video.currentTime/duration*100):0;if(time)time.textContent=formatVideoTime(video.currentTime)+' / '+formatVideoTime(duration)};video.addEventListener('loadedmetadata',sync);video.addEventListener('timeupdate',sync);video.addEventListener('durationchange',sync);sound.addEventListener('click',function(e){e.stopPropagation();video.muted=!video.muted;sound.setAttribute('aria-pressed',String(!video.muted));sound.setAttribute('aria-label',video.muted?'开启声音':'静音');sound.innerHTML=(video.muted?'🔇 <span>开启声音</span>':'🔊 <span>静音观看</span>');if(!video.muted)video.play().catch(function(){});});progress.addEventListener('input',function(e){e.stopPropagation();if(Number.isFinite(video.duration))video.currentTime=video.duration*(Number(progress.value)/100);});progress.addEventListener('click',function(e){e.stopPropagation()});sync();});}
 function actionMarkup(s,index){
  var visibleComments=featuredComments(index,s), curatedCount=(featuredCommentSeeds[index]||[]).length;
  return '<div data-social-panel="'+index+'"><div class="social-actions">'+[
   ['like',s.liked?'♥':'♡',s.likes,'赞',s.liked],['favorite',s.favorited?'★':'☆',s.favorites,'收藏',s.favorited],['comment','◌',s.commentCount,'评论',false],['share','↗',s.shares,'转发',false]
  ].map(function(a){return '<button type="button" '+(a[0]==='like'||a[0]==='favorite'?'aria-pressed="'+!!a[4]+'"':'')+' class="social-control '+(a[4]?'on':'')+'" data-social="'+a[0]+'" data-index="'+index+'"><span class="social-icon" aria-hidden="true">'+a[1]+'</span><b data-count="'+a[2]+'" title="'+a[2]+'">'+formatSocialCount(a[2])+'</b><span>'+a[3]+'</span></button>'}).join('')+'</div><section class="comments '+(openComments.has(index)?'open':'')+'" data-comments="'+index+'" aria-label="精选评论区"><div class="comments-label"><span class="featured-heading-icon" aria-hidden="true">✦</span>精选评论 <b title="精选评论 '+curatedCount+' 条">'+curatedCount+'</b><small>已为你筛选相关热评</small></div><div class="comment-list">'+visibleComments.map(function(c){var badge=c.pinned?'<span class="featured-comment-badge pinned"><span class="featured-comment-icon" aria-hidden="true">✦</span>置顶</span>':(c.featured?'<span class="featured-comment-badge"><span class="featured-comment-icon" aria-hidden="true">✦</span>精选</span>':'');return '<div class="comment-item '+(c.name==='你'?'comment-own':'')+'"><i aria-hidden="true">'+escapeHtml((c.name||'网友').slice(0,1))+'</i><p><strong>'+escapeHtml(c.name||'网友')+(c.name==='你'?'<small>我</small>':'')+badge+'</strong><span>'+escapeHtml(c.text)+'</span></p></div>'}).join('')+'</div><form class="comment-compose" data-comment-form="'+index+'"><label class="comment-input-label"><span class="sr-comment-label">写评论</span><textarea data-comment-input="'+index+'" rows="2" maxlength="500" placeholder="说说你的看法…" aria-label="写评论">'+escapeHtml(commentDrafts[index]||'')+'</textarea><span class="comment-compose-hint">Enter 发送 · Shift + Enter 换行</span></label><button type="submit" data-comment-send="'+index+'" '+(!(commentDrafts[index]||'').trim()?'disabled':'')+'>发送</button><span class="comment-feedback" role="status" aria-live="polite"></span></form></section></div>';
 }
 function refreshSocial(index){
  var state=socialFor(index,config.posts[index]);
  game.querySelectorAll('[data-social-panel="'+index+'"]').forEach(function(panel){
   var parent=panel.parentNode,holder=document.createElement('div');holder.innerHTML=actionMarkup(state,index);var replacement=holder.firstElementChild;panel.replaceWith(replacement);bindSocial(replacement);
  });
 }
 function renderEmptyState(){var filtered=searchQuery?'<h3>没有找到这条线索</h3><p>“'+escapeHtml(searchQuery)+'”不在当前公开档案里。换个关键词，或清除筛选继续查看。</p><button class=\"empty-action\" data-clear-search>清除线索筛选</button>':'<h3>这里还没有关注动态</h3><p>去首页发现更多大喇叭网友，关注后就能在这里看到更新。</p><button class=\"empty-action\" data-clear-search>去发现热帖</button>';return '<div class=\"empty-state\"><div class=\"empty-illustration\">◌</div>'+filtered+'</div>'; }
 function postMatches(p,i){if(!searchMatches(p,i))return false;if(activeChannel==='following')return !!p.following;if(activeChannel==='saved')return !!socialFor(i,p).favorited;if(activeChannel==='hot')return i<6||/热|婚礼|红毯|全家福/.test((p.title||'')+(p.tag||''));if(activeFeedTab==='scene')return /酒店|婚礼|现场/.test((p.title||'')+(p.body||'')+(p.tag||''));if(activeFeedTab==='anonymous')return /匿名|ANONYMOUS|SIGHTING|THREAD/.test((p.title||'')+(p.tag||''));if(activeFeedTab==='hot')return i<6||/热|婚礼|红毯|全家福/.test((p.title||'')+(p.tag||''));return true;}
 function renderPosts(){var list=game.querySelector('#post-grid'),skeleton=game.querySelector('#feed-skeleton'),entries=config.posts.map(function(p,i){return {p:p,i:i}}).filter(function(x){return postMatches(x.p,x.i)});if(skeleton)skeleton.hidden=true;list.hidden=false;if(!entries.length){list.innerHTML=renderEmptyState();list.querySelectorAll('[data-clear-search]').forEach(function(btn){btn.addEventListener('click',function(){applySearch('')})});game.querySelector('#read-progress').textContent='已查看 '+viewed.size+' / '+config.posts.length+' 条';game.querySelector('#next-story').disabled=true;return;}list.innerHTML=entries.map(function(x){var p=x.p,i=x.i,s=socialFor(i,p),verify=(p.verify||(['gold','blue','blue','gold'][i%4])),name=p.user||['阿芙','陆遥','匿名住客','酒店前台','M-17'][i%5];return '<article class=\"gossip-post '+(viewed.has(i)?'viewed':'')+'\" data-post=\"'+i+'\"><div class=\"post-info\"><div class=\"post-author\"><i>'+escapeHtml(name.slice(0,1))+'</i><span><strong>'+escapeHtml(name)+'</strong><small><b class=\"verify-badge verify-'+verify+'\">V</b> '+escapeHtml(p.time||'刚刚')+' · '+escapeHtml(p.location||'爱非尔酒店')+'</small></span></div><div class=\"post-copy\"><span class=\"post-tag\">'+escapeHtml(p.tag||'大喇叭热帖')+'</span><h3>'+escapeHtml(p.title||'未命名帖子')+'</h3><p>'+escapeHtml(p.body||'')+'</p></div><div class=\"post-media '+(p.mediaType==='video'?'post-media-video':'post-media-image')+'">'+mediaMarkup(p,false)+'</div>'+actionMarkup(s,i)+'<div class=\"post-foot\"><span>'+String(i+1).padStart(2,'0')+' / '+String(config.posts.length).padStart(2,'0')+'</span><b>'+ (viewed.has(i)?'已查看':'点击查看') +'</b></div></div></article>'}).join('');bindVideoPreviews(list);bindSocial(list);list.querySelectorAll('[data-feed-media]').forEach(function(media){media.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();openFeedImageLightbox(media.currentSrc||media.src,media.alt)})});list.querySelectorAll('[data-post]').forEach(function(card){card.addEventListener('click',function(e){if(e.target.closest('.social-control,.comment-compose,.comments,[data-video-control],[data-feed-media]'))return;var video=e.target.closest('.post-video-wrap video');if(video&&!video.muted){e.stopPropagation();if(video.paused)video.play().catch(function(){});else video.pause();return;}openPost(Number(card.dataset.post))})});game.querySelector('#read-progress').textContent='已查看 '+viewed.size+' / '+config.posts.length+' 条';game.querySelector('#next-story').disabled=false;}
 function showSkeleton(){var skeleton=game.querySelector('#feed-skeleton'),list=game.querySelector('#post-grid');if(skeleton){skeleton.hidden=false;list.hidden=true;}}
 function updateFeedNav(){game.querySelectorAll('[data-feed-tab]').forEach(function(btn){var active=btn.dataset.feedTab===activeFeedTab;btn.classList.toggle('active',active);btn.setAttribute('aria-selected',active?'true':'false')});game.querySelectorAll('[data-channel]').forEach(function(btn){var active=btn.dataset.channel===activeChannel;btn.classList.toggle('active',active)});}
 function bindFeedNav(){game.querySelectorAll('[data-feed-tab]').forEach(function(btn){btn.addEventListener('click',function(){activeFeedTab=btn.dataset.feedTab;activeChannel='recommend';updateFeedNav();renderPosts()})});game.querySelectorAll('[data-channel]').forEach(function(btn){btn.addEventListener('click',function(){activeChannel=btn.dataset.channel;activeFeedTab='recommend';updateFeedNav();renderPosts()})});var form=game.querySelector('#search-form'),input=game.querySelector('#feed-search-input');if(form)form.addEventListener('submit',function(e){e.preventDefault();applySearch(input?input.value:'')});game.querySelectorAll('[data-search-term]').forEach(function(btn){btn.addEventListener('click',function(){applySearch(btn.dataset.searchTerm||'')})});var focus=game.querySelector('#focus-search');if(focus)focus.addEventListener('click',function(){if(input){input.focus();input.select()}showNotice('输入人物、地点或房间号，搜索只会筛选本地剧情线索')});var more=game.querySelector('#more-hot');if(more)more.addEventListener('click',function(){var hint=game.querySelector('#search-hint');if(hint)hint.textContent='更多线索：陈梦雄、陈美云、马尔科、林曼曼、全家福。点击热搜词即可筛选。';if(input){input.focus();input.select()}showNotice('已展开可搜索的剧情线索')});updateSearchInput();updateSearchHint();updateFeedNav();}
 function bindSocial(root){
  root.querySelectorAll('[data-social]').forEach(function(button){button.addEventListener('click',function(e){
   e.stopPropagation();var index=Number(button.dataset.index),s=socialFor(index,config.posts[index]),kind=button.dataset.social;
   if(kind==='comment'){
    var box=root.querySelector('[data-comments="'+index+'"]'),detail=!!button.closest('#detail-social');
    if(detail||!openComments.has(index)){openComments.add(index);box.classList.add('open');var input=box.querySelector('textarea');if(input)input.focus();}else{openComments.delete(index);box.classList.remove('open');}return;
   }
   if(kind==='like'){s.liked=!s.liked;s.likes+=s.liked?1:-1;}
   else if(kind==='favorite'){s.favorited=!s.favorited;s.favorites+=s.favorited?1:-1;}
   else if(kind==='share'){
    s.shares+=1;var shareText='【'+(config.posts[index].title||'大喇叭热帖')+'】大喇叭 / 听见风声，挖出真相';
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(shareText).then(function(){showNotice('分享文案已复制')}).catch(function(){showNotice('转发已记录')});else showNotice('转发已记录');
   }
   socialState[index]=s;saveSocial();refreshSocial(index);
  })});
  root.querySelectorAll('[data-comment-form]').forEach(function(form){
   var index=Number(form.dataset.commentForm),input=form.querySelector('textarea'),send=form.querySelector('[data-comment-send]');
   input.addEventListener('input',function(){commentDrafts[index]=input.value;send.disabled=!input.value.trim();form.querySelector('.comment-feedback').textContent='';});
   input.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(input.value.trim())form.requestSubmit();}});
   form.addEventListener('submit',function(e){
    e.preventDefault();e.stopPropagation();var text=input.value.trim();if(!text)return;
    var s=socialFor(index,config.posts[index]);s.comments=s.comments.concat({name:'你',text:text,createdAt:Date.now()});socialState[index]=s;
    var saved=saveSocial(),detail=!!form.closest('#detail-social');commentDrafts[index]='';openComments.add(index);refreshSocial(index);
    var scope=detail?game.querySelector('#detail-social'):game.querySelector('#post-grid'),panel=scope.querySelector('[data-social-panel="'+index+'"]');
    if(panel){panel.querySelector('.comment-feedback').textContent=saved?'评论已发送':'已发送，本次浏览有效（浏览器未能保存）';panel.querySelector('textarea').focus();var list=panel.querySelector('.comment-list');list.scrollTop=list.scrollHeight;}
    showNotice('评论已发送');
   });
  });
 }
 function showNotice(text){var n=game.querySelector('#feed-notice');if(!n)return;n.textContent=text;n.classList.add('show');clearTimeout(showNotice.timer);showNotice.timer=setTimeout(function(){n.classList.remove('show')},1800)}
 function openPost(index){var p=config.posts[index];currentPost=index;var s=socialFor(index,p);var name=p.user||['娱乐八卦周刊','财经显微镜','嗑学家不睡觉','红毯前排','全家福放大镜'][index%5];var verify=p.verify||(['gold','blue','blue','gold'][index%4]);var meta=(p.time||['2小时前','昨天 22:18','昨天 20:06'][index%3])+' · '+(p.source||'大喇叭客户端');game.querySelector('#detail-author-avatar').textContent=name.slice(0,1);game.querySelector('#detail-author-name').innerHTML=escapeHtml(name)+' <b class="verify-badge verify-'+escapeHtml(verify)+'">V</b>';game.querySelector('#detail-author-meta').textContent=meta;game.querySelector('#detail-media').innerHTML=mediaMarkup(p,true);game.querySelector('.detail-expand').hidden=p.mediaType!=='image'||!p.mediaUrl;game.querySelector('#detail-tag').textContent=p.tag||'大喇叭热帖';game.querySelector('#detail-title').textContent=p.title||'';game.querySelector('#detail-body').textContent=p.body||'';game.querySelector('#detail-social').innerHTML=actionMarkup(s,index);game.querySelector('#post-detail').hidden=false;bindSocial(game.querySelector('#detail-social'));}
 function openStorySlice(index){var p=config.posts[index],viewer=game.querySelector('#story-viewer'),stage=game.querySelector('#story-stage');currentPost=index;game.querySelector('#story-counter').textContent='SLICE '+String(p.sliceNo||index+1).padStart(2,'0')+' / 06';game.querySelector('#story-viewer-brand').textContent='大喇叭 / 豪门婚礼';game.querySelector('#story-scene').textContent=p.scene||'爱非尔酒店 · 现场';game.querySelector('#story-slice-title').textContent=p.title||'';game.querySelector('#story-script').textContent=p.script||p.body||'';var src=p.mediaUrl||'';stage.innerHTML=p.storyType==='video'&&src?'<video id="story-player-video" src="'+escapeHtml(src)+'" playsinline controls></video>':'<div class="story-image-frame">'+(src?'<img src="'+escapeHtml(src)+'" alt="'+escapeHtml(p.title||'切片画面')+'">':'<span>待上传切片画面</span>')+'</div>';viewer.hidden=false;viewed.add(index);renderPosts();var v=stage.querySelector('video');if(v){v.playbackRate=Number(game.querySelector('#story-speed').value);v.addEventListener('ended',function(){game.querySelector('#story-swipe-hint').classList.add('ready')},{once:true})}bindStorySwipe();}
 function nextStorySlice(){var next=currentPost+1;if(next<6)openStorySlice(next);else closeStoryViewer()}
 function playCharacterSfx(kind){var soundToggle=document.querySelector('#sound');if(soundToggle&&soundToggle.getAttribute('aria-pressed')!=='true')return;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{if(!caseAudioContext)caseAudioContext=new AC();if(caseAudioContext.state==='suspended')caseAudioContext.resume();var now=caseAudioContext.currentTime,gain=caseAudioContext.createGain();gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.075,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.28);gain.connect(caseAudioContext.destination);var notes=kind==='rotate'?[392,523,659]:[330,494,740];notes.forEach(function(freq,index){var osc=caseAudioContext.createOscillator();osc.type='sine';osc.frequency.value=freq;osc.connect(gain);osc.start(now+index*.045);osc.stop(now+.28)});}catch(e){}}
 function syncNetworkCircles(){var svg=game.querySelector('.case-select-lines');if(!svg||!svg.getBoundingClientRect)return;var rect=svg.getBoundingClientRect(),vb=svg.viewBox&&svg.viewBox.baseVal;if(!rect.width||!rect.height||!vb||!vb.width||!vb.height)return;var ratio=(rect.height/vb.height)/(rect.width/vb.width);svg.querySelectorAll('.case-network-node-halo').forEach(function(el){el.setAttribute('rx',(10*ratio).toFixed(3));el.setAttribute('ry','10')});svg.querySelectorAll('.case-network-node-core').forEach(function(el){el.setAttribute('rx',(4*ratio).toFixed(3));el.setAttribute('ry','4')})}
 function setCharacterFocus(key){var board=game.querySelector('.case-select-panel');if(!board)return;var m=characterMontages[key],index=characterCycleOrder.indexOf(key),nextKey=characterCycleOrder[(index+1)%characterCycleOrder.length],next=characterMontages[nextKey];characterFocus=key;board.dataset.focus=key;game.querySelectorAll('[data-character-choice]').forEach(function(btn){var active=btn.dataset.characterChoice===key;btn.setAttribute('aria-current',active?'true':'false')});var slots=characterNetworkSlots[key]||characterNetworkSlots.marco;game.querySelectorAll('[data-network-node]').forEach(function(node){var nodeKey=node.dataset.networkNode,active=nodeKey===key;node.setAttribute('aria-current',active?'true':'false');if(slots[nodeKey]!=null)node.setAttribute('transform','translate('+slots[nodeKey]+' 48)')});syncNetworkCircles();clearTimeout(board._networkPulseTimer);board.classList.remove('is-network-switching');void board.offsetWidth;board.classList.add('is-network-switching');board._networkPulseTimer=setTimeout(function(){board.classList.remove('is-network-switching')},950);var status=board.querySelector('[data-case-status]'),label=board.querySelector('[data-case-focus-label]'),cycle=board.querySelector('[data-character-cycle]'),subject=board.querySelector('[data-case-cycle-subject]'),cycleIndex=board.querySelector('[data-case-cycle-index]');if(status)status.textContent='当前视角 / VIEW '+String(m.index).padStart(2,'0');if(label)label.textContent=m.name+' · '+m.title;if(cycle){cycle.setAttribute('aria-label','切换视角：当前'+m.name+'，下一位'+next.name);if(subject)subject.textContent='下一位：'+next.name;if(cycleIndex)cycleIndex.textContent=String(m.index).padStart(2,'0')+' → '+String(next.index).padStart(2,'0');}}
 function cycleCharacterFocus(){var index=characterCycleOrder.indexOf(characterFocus);setCharacterFocus(characterCycleOrder[(index+1)%characterCycleOrder.length]);playCharacterSfx('rotate');}
 function bindCharacterBoard(){var board=game.querySelector('.case-select-panel');if(!board||board.dataset.bound)return;if(!board.dataset.focus)setCharacterFocus('marco');var cycle=board.querySelector('[data-character-cycle]');if(cycle)cycle.addEventListener('click',function(){cycleCharacterFocus();});board.querySelectorAll('[data-network-node]').forEach(function(node){var activate=function(){var key=node.dataset.networkNode;if(key){setCharacterFocus(key);playCharacterSfx('rotate')}};node.addEventListener('click',activate);node.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}})});board.querySelectorAll('[data-network-route]').forEach(function(route){route.addEventListener('click',function(){cycleCharacterFocus()});route.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();cycleCharacterFocus()}})});var introContinue=board.querySelector('[data-case-intro-continue]');if(introContinue)introContinue.addEventListener('click',function(){finishCharacterIntro(board)});syncNetworkCircles();if(!board.dataset.networkResizeBound){window.addEventListener('resize',syncNetworkCircles);board.dataset.networkResizeBound='1'}board.dataset.bound='1';}
 function finishCharacterIntro(board){if(!board||!board.classList.contains('is-intro'))return;var intro=board.querySelector('.case-select-intro');clearTimeout(board._introExitTimer);clearTimeout(board._introHideTimer);board.classList.add('is-intro-leaving');board._introHideTimer=setTimeout(function(){board.classList.remove('is-intro','is-intro-leaving');board.querySelectorAll('.case-select-cards,.case-select-switch,.case-select-lines,.case-network-route-control').forEach(function(node){node.inert=false});if(intro)intro.hidden=true},700)}
 function beginCharacterIntro(board){if(!board||board.dataset.introShown==='1')return;var intro=board.querySelector('.case-select-intro');if(!intro)return;board.dataset.introShown='1';clearTimeout(board._introExitTimer);clearTimeout(board._introHideTimer);intro.hidden=false;board.classList.remove('is-intro-leaving');board.classList.add('is-intro');board.querySelectorAll('.case-select-cards,.case-select-switch,.case-select-lines,.case-network-route-control').forEach(function(node){node.inert=true})}
 function showCharacterSelect(withIntro){var viewer=game.querySelector('#story-viewer'),board=game.querySelector('.case-select-panel');if(viewer&&!viewer.hidden)closeStoryViewer();showScreen('characters');game.scrollTop=0;setCharacterFocus('marco');bindCharacterBoard();if(board&&!board.dataset.ready){clearTimeout(board._readyTimer);board._readyTimer=setTimeout(function(){board.dataset.ready='1'},950)}if(withIntro)beginCharacterIntro(board)}
 function characterMotionDuration(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches||game.closest('.stage').classList.contains('reduce-motion')?0:720;}
 function clearCharacterLaunch(){var panel=game.querySelector('.case-select-panel');if(panel){panel.classList.remove('is-launching');panel.removeAttribute('data-launching');panel.removeAttribute('aria-busy');}}
 function launchCharacterMontage(key){var panel=game.querySelector('.case-select-panel'),viewer=game.querySelector('#story-viewer');if(!panel||panel.classList.contains('is-intro')||!characterMontages[key]||!viewer.hidden||panel.classList.contains('is-launching'))return;playCharacterSfx('select');panel.dataset.launching=key;panel.classList.add('is-launching');panel.setAttribute('aria-busy','true');openCharacterMontage(key);}
 function openCharacterMontage(key){
  var m=characterMontages[key];if(!m)return;
  var viewer=game.querySelector('#story-viewer'),stage=game.querySelector('#story-stage');
  clearTimeout(viewer._characterExitTimer);clearTimeout(viewer._characterLoadTimer);
  currentPost=null;viewer.dataset.mode='character';viewer.dataset.character=key;viewer.removeAttribute('data-ended');
  viewer.classList.remove('character-transition-in','character-transition-out','character-ready');
  game.querySelector('#story-counter').textContent='CHARACTER '+String(m.index).padStart(2,'0')+' / 03';
  game.querySelector('#story-viewer-brand').textContent=m.name+' / '+m.title;
  game.querySelector('#story-scene').textContent=m.scene;game.querySelector('#story-slice-title').textContent=m.name+'：'+m.title;game.querySelector('#story-script').textContent=m.script;
  stage.innerHTML='<video id="story-player-video" playsinline preload="auto" aria-label="'+escapeHtml(m.name)+'人物视频"></video><button class="character-play-fallback" type="button" hidden>播放'+escapeHtml(m.name)+'人物视频 ▷</button>';
  var hint=game.querySelector('#story-swipe-hint');hint.textContent='返回人物选择';hint.classList.remove('ready');hint.setAttribute('aria-hidden','true');
  viewer.hidden=false;
  var v=stage.querySelector('video'),playButton=stage.querySelector('.character-play-fallback');
  function active(){return !viewer.hidden&&viewer.dataset.mode==='character'&&stage.querySelector('video')===v&&!viewer.classList.contains('character-transition-out');}
  function reveal(){if(!active())return;clearTimeout(viewer._characterLoadTimer);clearCharacterLaunch();viewer.classList.add('character-ready');}
  function retry(){v.play().catch(function(){if(!active())return;reveal();playButton.hidden=false;playButton.focus();});}
  playButton.addEventListener('click',function(){playButton.hidden=true;retry()});
  v.addEventListener('playing',function(){playButton.hidden=true;reveal()});
  v.addEventListener('ended',function(){if(active())closeStoryViewer()},{once:true});
  v.addEventListener('error',function(){if(!active())return;showNotice('人物视频暂时无法播放，请稍后重试');closeStoryViewer()},{once:true});
  v.playbackRate=1;v.src=m.video;retry();
  viewer._characterLoadTimer=setTimeout(function(){if(active()&&!viewer.classList.contains('character-ready')){reveal();playButton.hidden=false;playButton.textContent='点击重试播放 ▷';}},12000);
  bindStorySwipe();
 }
 function closeStoryViewer(){
  var viewer=game.querySelector('#story-viewer');if(!viewer)return;
  var v=game.querySelector('#story-player-video'),wasCharacter=viewer.dataset.mode==='character';
  if(wasCharacter){
   if(viewer.classList.contains('character-transition-out'))return;
   clearTimeout(viewer._characterLoadTimer);clearCharacterLaunch();
   var card=game.querySelector('[data-character-choice="'+viewer.dataset.character+'"]');
   if(card)card.focus({preventScroll:true});
   viewer.classList.add('character-transition-out');
   var duration=characterMotionDuration(),start=performance.now(),volume=v?v.volume:1;
   function fadeSound(now){if(!v||v.paused)return;var fraction=duration?Math.min(1,(now-start)/duration):1;v.volume=volume*(1-fraction);if(fraction<1)requestAnimationFrame(fadeSound);}
   requestAnimationFrame(fadeSound);
   viewer._characterExitTimer=setTimeout(function(){
    if(v){v.pause();v.removeAttribute('src');v.load();}
    viewer.hidden=true;viewer.dataset.mode='slice';viewer.classList.remove('character-transition-out','character-ready');currentPost=null;
   },duration);
   return;
  }
  viewer.hidden=true;if(v)v.pause();currentPost=null;
 }
 function openDetailLightbox(){var media=game.querySelector('#detail-media img'),lightbox=game.querySelector('#detail-lightbox'),image=game.querySelector('#detail-lightbox-image');if(!media||!lightbox||!image)return;image.src=media.currentSrc||media.src;image.alt=media.alt||'帖子大图';lightbox.hidden=false;}
 function openFeedImageLightbox(src,alt){var lightbox=game.querySelector('#detail-lightbox'),image=game.querySelector('#detail-lightbox-image');if(!src||!lightbox||!image)return;image.src=src;image.alt=alt||'帖子配图';lightbox.hidden=false;lightbox.dataset.source='feed';}
 function closeDetailLightbox(){var lightbox=game.querySelector('#detail-lightbox'),image=game.querySelector('#detail-lightbox-image');if(lightbox)lightbox.hidden=true;if(image)image.removeAttribute('src');}
 function bindStorySwipe(){var viewer=game.querySelector('#story-viewer');if(viewer.dataset.bound)return;viewer.dataset.bound='1';var startY=0;viewer.addEventListener('touchstart',function(e){startY=e.changedTouches[0].clientY},{passive:true});viewer.addEventListener('touchend',function(e){if(viewer.dataset.mode==='character')return;if(startY-e.changedTouches[0].clientY>50)nextStorySlice()},{passive:true});viewer.addEventListener('wheel',function(e){if(viewer.dataset.mode==='character')return;if(e.deltaY>30){e.preventDefault();nextStorySlice()}},{passive:false});game.querySelector('#story-swipe-hint').addEventListener('click',function(){if(viewer.dataset.mode==='character')closeStoryViewer();else nextStorySlice()});game.querySelector('#close-story-viewer').addEventListener('click',closeStoryViewer);game.querySelector('#story-speed').addEventListener('change',function(e){var v=game.querySelector('#story-player-video');if(v)v.playbackRate=Number(e.target.value)});}
 function closePost(){if(currentPost!==null)viewed.add(currentPost);currentPost=null;game.querySelector('#post-detail').hidden=true;renderPosts()}
 function runLoadingGate(){var gate=game.querySelector('#loading-gate');if(!gate){renderPosts();return;}var bar=gate.querySelector('#loading-progress-bar'),percent=gate.querySelector('#loading-percent'),count=gate.querySelector('#loading-count'),status=gate.querySelector('#loading-status'),hint=gate.querySelector('#loading-hint'),duration=2600,start=performance.now(),messages=['锁定婚礼现场 · 建立安全连接','读取公开信息流 · 校验时间线','同步六段剧情切片 · 解密现场画面','大喇叭已接入 · 欢迎入住'];gate.hidden=false;var tick=function(now){var p=Math.min(1,(now-start)/duration),value=Math.round(p*100),stage=Math.min(messages.length-1,Math.floor(p*messages.length));bar.style.width=value+'%';percent.textContent=String(value).padStart(2,'0')+'%';count.textContent=String(Math.min(6,Math.floor(p*6)+1)).padStart(2,'0')+' / 06';status.textContent=messages[stage];hint.textContent=p<1?'请稍候，正在读取现场信号':'连接完成，正在进入大喇叭';if(p<1)requestAnimationFrame(tick);else{setTimeout(function(){gate.hidden=true;renderPosts()},180)}};requestAnimationFrame(tick)}
 function openStory(){showScreen('story');var v=game.querySelector('#story-video');v.src=config.storyVideo||'';game.querySelector('#story-title').textContent=config.storyTitle||'序章';game.querySelector('#story-copy').textContent=config.storyCopy||'';if(v.src)v.load()}
 function hydrateStoryAsset(){if(!config.storyAssetId)return;try{var req=indexedDB.open('affair-editor-assets',1);req.onsuccess=function(){var db=req.result,tx=db.transaction('files','readonly'),get=tx.objectStore('files').get(config.storyAssetId);get.onsuccess=function(){if(get.result){config.storyVideo=URL.createObjectURL(get.result)}}}}catch(e){}}
 function hydratePostAssets(){if(!config.posts)return;try{var req=indexedDB.open('affair-editor-assets',1);req.onsuccess=function(){var db=req.result;config.posts.forEach(function(p){if(!p.mediaAssetId)return;var get=db.transaction('files','readonly').objectStore('files').get(p.mediaAssetId);get.onsuccess=function(){if(get.result){p.mediaUrl=URL.createObjectURL(get.result);renderPosts()}}})}}catch(e){}}
 function enterMonitor(){startMonitorTransition(function(){game.hidden=true;window.__returnToGame=true;if(window.openSimulationMonitor)window.openSimulationMonitor()})}
 window.enterMonitor=enterMonitor;
 // Keep the film outside player-game so hiding the feed cannot hide playback.
 var policeVisitBackground=[];
 var monitorTransitionBusy=false,monitorTransitionTimer=null;
 function startMonitorTransition(after){
  var shell=document.getElementById('monitor-transition'),video=document.getElementById('monitor-transition-video');
  if(monitorTransitionBusy)return;
  monitorTransitionBusy=true;
  if(!shell||!video){monitorTransitionBusy=false;if(after)after();return;}
  clearTimeout(monitorTransitionTimer);shell.hidden=false;shell.classList.remove('monitor-transition-exit');
  var progress=document.getElementById('monitor-link-progress'),percent=document.getElementById('monitor-link-percent'),progressFrame=null,lastPercent=-1;
  function setProgress(value){var rounded=Math.floor(value);if(progress){progress.querySelector('span').style.width=value+'%';if(rounded!==lastPercent)progress.setAttribute('aria-valuenow',String(rounded));}if(percent&&rounded!==lastPercent)percent.textContent=String(rounded).padStart(2,'0')+'%';lastPercent=rounded;}
  function updateProgress(){if(!monitorTransitionBusy)return;var duration=video.duration;setProgress(Number.isFinite(duration)&&duration>0?Math.min(99,video.currentTime/duration*100):0);progressFrame=requestAnimationFrame(updateProgress);}
  setProgress(0);progressFrame=requestAnimationFrame(updateProgress);
  video.onended=complete;video.onerror=complete;video.currentTime=0;video.muted=false;video.volume=.85;video.playbackRate=1;video.load();
  function complete(){if(!monitorTransitionBusy)return;monitorTransitionBusy=false;cancelAnimationFrame(progressFrame);setProgress(100);clearTimeout(monitorTransitionTimer);video.pause();if(after)after();requestAnimationFrame(function(){requestAnimationFrame(function(){shell.classList.add('monitor-transition-exit');setTimeout(function(){shell.hidden=true;shell.classList.remove('monitor-transition-exit');video.onended=null;video.onerror=null},760)})});}
  monitorTransitionTimer=setTimeout(complete,8200);
  video.play().catch(function(){clearTimeout(monitorTransitionTimer);monitorTransitionTimer=setTimeout(complete,350)});
 }
 function finishPoliceVisit(){
  var section=document.getElementById('police-visit');
  if(!section||section.hidden||section.dataset.finishing==='1')return;
  section.dataset.finishing='1';section.classList.add('police-visit-exit');
  // 先收住警察来访的最后一帧，再播放 Blender 监控设备开启过场。
  setTimeout(function(){
   section.hidden=true;section.classList.remove('police-visit-exit','police-visit-reveal');
   section.removeAttribute('data-finishing');
   policeVisitBackground.forEach(function(item){item.node.inert=item.inert});policeVisitBackground=[];
   document.body.classList.remove('police-visit-active');
   startMonitorTransition(function(){game.hidden=true;window.__returnToGame=false;if(window.openSimulationMonitor)window.openSimulationMonitor();});
  },450);
 }
 function openPoliceVisit(options){
  options=options||{};
  var section=document.getElementById('police-visit'),video=document.getElementById('police-visit-video'),loading=document.getElementById('police-visit-loading'),bar=document.getElementById('police-visit-progress-bar');
  if(!section||!video||!section.hidden)return;
  document.querySelectorAll('video').forEach(function(other){if(other!==video)other.pause()});
  policeVisitBackground=Array.from(section.parentElement.children).filter(function(node){return node!==section}).map(function(node){var previous=node.inert;node.inert=true;return {node:node,inert:previous}});
  section.classList.remove('police-visit-exit','police-visit-reveal');section.removeAttribute('data-finishing');
  section.hidden=false;document.body.classList.add('police-visit-active');section.focus({preventScroll:true});
  video.controls=false;video.disablePictureInPicture=true;video.currentTime=0;video.playbackRate=1;video.muted=false;
  if(loading){loading.hidden=false;loading.textContent='正在接入现场画面…'}
  if(bar)bar.style.width='0%';
  video.onended=finishPoliceVisit;
  video.onplaying=function(){if(loading)loading.hidden=true;if(options.onplaying){var ready=options.onplaying;options.onplaying=null;ready();}};
  video.onerror=function(){if(loading){loading.hidden=false;loading.textContent='视频读取失败，请刷新后重试'}if(options.onerror)options.onerror();};
  video.ontimeupdate=function(){if(bar&&Number.isFinite(video.duration)&&video.duration>0)bar.style.width=(video.currentTime/video.duration*100)+'%'};
  // Invoke play directly in the Next click's user gesture, before any animation/timer.
  video.play().catch(function(error){
   if(error.name==='AbortError'&&!section.hidden&&!video.error){video.play().catch(video.onerror)}
   else video.onerror();
  });
 }
 window.openPoliceVisitFromFamily=openPoliceVisit;
 window.cancelPoliceVisitFromFamily=function(){
  var section=document.getElementById('police-visit'),video=document.getElementById('police-visit-video');
  video.pause();section.hidden=true;section.classList.remove('family-film-pending');
  policeVisitBackground.forEach(function(item){item.node.inert=item.inert});policeVisitBackground=[];
  document.body.classList.remove('police-visit-active');
 };
 document.addEventListener('keydown',function(event){
  var section=document.getElementById('police-visit');
  if(section&&!section.hidden){event.preventDefault();event.stopImmediatePropagation()}
 },true);
 function returnToStory(){window.__returnToGame=false;game.hidden=false;showScreen('story')}
 function closeGame(){game.hidden=true;viewed.clear();closeStoryViewer();showScreen('feed');document.title='大喇叭 — 全网热帖 · affair';if(window.backMenu)window.backMenu()}
 function preparePreviewGame(){if(window.closeSimulationMonitor)window.closeSimulationMonitor();window.__returnToGame=false;readConfig();game.hidden=false;game.querySelector('#loading-gate').hidden=true;game.querySelector('#post-detail').hidden=true;closeStoryViewer();document.title='大喇叭 — 全网热帖';}
 function previewNavigate(target){if(document.body.classList.contains('interrogation-active')||document.body.classList.contains('police-visit-active'))return;if(target==='family'){preparePreviewGame();window.openFamilyArchive();return;}if(target==='police'){preparePreviewGame();openPoliceVisit();return;}if(target==='interrogation'){if(window.openInterrogationFilm)window.openInterrogationFilm();return;}if(target==='menu'){if(window.closeSimulationMonitor)window.closeSimulationMonitor();game.hidden=true;game.querySelector('#loading-gate').hidden=true;game.querySelector('#post-detail').hidden=true;if(window.backMenu)window.backMenu();return;}if(target==='monitor'){window.__returnToGame=false;enterMonitor();return;}if(target==='archive'||target==='settings'){if(window.closeSimulationMonitor)window.closeSimulationMonitor();game.hidden=true;if(window.backMenu)window.backMenu();var menuButton=document.querySelector('[data-action="'+target+'"]');if(menuButton)menuButton.click();return;}preparePreviewGame();if(target==='feed'){resetFeedSession();showScreen('feed');renderPosts();return;}if(target==='characters'){var board=game.querySelector('.case-select-panel');if(board){clearTimeout(board._introHideTimer);clearTimeout(board._introExitTimer);board.classList.remove('is-intro','is-intro-leaving');var intro=board.querySelector('.case-select-intro');if(intro)intro.hidden=true;board.querySelectorAll('.case-select-cards,.case-select-switch,.case-select-lines,.case-network-route-control').forEach(function(node){node.inert=false});}showCharacterSelect(false);return;}if(target==='story'){openStory();return;}}
 function escapeHtml(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 window.showPostMonitorCharacters=function(){window.__returnToGame=false;game.hidden=false;game.querySelector('#loading-gate').hidden=true;game.querySelector('#post-detail').hidden=true;var board=game.querySelector('.case-select-panel');if(board)delete board.dataset.introShown;showCharacterSelect(true);};
 window.startInteractivePrologue=function(){resetFeedSession();readConfig();hydrateStoryAsset();hydratePostAssets();document.title='大喇叭 — 全网热帖';game.hidden=false;showScreen('feed');showSkeleton();runLoadingGate()};window.returnToStoryVideo=returnToStory;window.previewNavigate=previewNavigate;
 document.addEventListener('DOMContentLoaded',function(){readConfig();bindFeedNav();game.querySelector('#close-game').addEventListener('click',closeGame);game.querySelector('#close-detail').addEventListener('click',closePost);game.querySelector('#detail-back').addEventListener('click',closePost);game.querySelector('.detail-follow').addEventListener('click',function(){this.textContent=this.textContent==='关注'?'已关注':'关注';this.classList.toggle('is-following')});game.querySelector('.detail-expand').addEventListener('click',function(e){e.stopPropagation();openDetailLightbox()});game.querySelector('#detail-lightbox-close').addEventListener('click',function(e){e.stopPropagation();closeDetailLightbox()});game.querySelector('#detail-lightbox').addEventListener('click',function(e){if(!e.target.closest('#detail-lightbox-image'))closeDetailLightbox()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!game.querySelector('#detail-lightbox').hidden)closeDetailLightbox()});game.querySelector('#next-story').addEventListener('click',function(){window.openFamilyArchive()});bindCharacterBoard();game.querySelectorAll('[data-character-choice]').forEach(function(btn){btn.addEventListener('click',function(){launchCharacterMontage(btn.dataset.characterChoice)})});game.querySelector('#go-monitor').addEventListener('click',enterMonitor);game.querySelector('#story-back-feed').addEventListener('click',function(){showScreen('feed');renderPosts()});game.querySelector('#post-detail').addEventListener('click',function(e){if(e.target.id==='post-detail')closePost()})});
})();
