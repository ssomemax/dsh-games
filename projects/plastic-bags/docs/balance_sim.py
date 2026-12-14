# 《叠完外婆的一百万个塑料袋》数值模型 v0.1（设计文档配套，2026-12-12）
# 假设：每天 3 次、每次 8 分钟在线，间隔 4/8/12 小时；按住连叠每秒 3 下；按性价比贪心购买。
# 最终数值模型：手法(点按) + 5 级帮手 + 5 件房间工具 + 离线上限
ROOMS=[("厨房抽屉",1000),("储物间",9000),("衣柜和床底",40000),("阁楼",100000),("车库",250000),("地下室",600000)]
P=dict(FOLDS=3,TAPS=3.0,TAP_BASE=10,TAP_G=1.75,MS=10,MSX=1.5,TOOL_X=1.25)
# (名字, 每个每秒叠袋数, 首个价格, 解锁房间序号, 价格倍率)
HELP=[("外婆",0.05,15,0,1.6),("外公",0.15,200,1,1.55),("妈妈",0.4,3000,2,1.5),("表弟",1.0,30000,3,1.45),("王阿姨",2.5,250000,4,1.4)]
# (名字, 价格, 解锁房间序号)；每件让点按和帮手都 ×TOOL_X
TOOLS=[("晾衣夹",2000,1),("压平板",20000,2),("折袋模板",80000,3),("半自动折袋机",240000,4),("折袋流水线",600000,5)]
CAPS=[(2,0),(4,5000),(6,50000),(8,300000)]
def run(sess_min=8,ad=True,trace=None):
    gaps=[4,8,12]; cash=bags=0.0; L=0; n=[0]*len(HELP); tools=0; capi=0; room=0
    act=0; wall=0.0; log=[]; si=0
    tm=lambda: P['TOOL_X']**tools
    hr=lambda: tm()*sum(HELP[i][1]*n[i]*(P['MSX'] if n[i]>=P['MS'] else 1) for i in range(len(HELP)))
    tr=lambda: tm()*P['TAPS']*(1+L)/P['FOLDS']
    target=lambda r: sum(x[1] for x in ROOMS[:r+1])
    def gain(b):
        nonlocal cash,bags,room
        b=min(b,1e6-bags); bags+=b; cash+=b
        while room<len(ROOMS) and bags>=target(room)-1e-6:
            log.append((ROOMS[room][0],act/60,wall)); room+=1
    def shop():
        nonlocal cash,L,tools,capi
        while True:
            o=[]
            c=P['TAP_BASE']*P['TAP_G']**L; o.append((tm()*P['TAPS']/P['FOLDS']*0.3/c,c,'t',0))
            for i,(nm,r,c0,u,g) in enumerate(HELP):
                if room>=u:
                    c=c0*g**n[i]; m=lambda k:(P['MSX'] if k>=P['MS'] else 1)
                    o.append((tm()*r*((n[i]+1)*m(n[i]+1)-n[i]*m(n[i]))/c,c,'h',i))
            if tools<len(TOOLS) and room>=TOOLS[tools][2]:
                c=TOOLS[tools][1]; o.append((1e9,c,'k',0))   # players always want the new tool
            if capi+1<len(CAPS): c=CAPS[capi+1][1]; o.append((hr()*2/c,c,'c',0))
            o.sort(key=lambda x:-x[0]); bought=False
            for v,c,k,i in o:
                if k=='k' and c>cash: break   # save for tool
                if c<=cash:
                    cash-=c; bought=True
                    if k=='t': L+=1
                    elif k=='h': n[i]+=1
                    elif k=='k': tools+=1
                    else: capi+=1
                    break
            if not bought: return
    while room<len(ROOMS) and wall<24*30:
        for s in range(int(sess_min*60)):
            gain(tr()+hr()); act+=1; wall+=1/3600
            if s%5==0: shop()
            if room>=len(ROOMS): break
        if room>=len(ROOMS): break
        g=gaps[si%3]; si+=1; wall+=g
        gain(min(g,CAPS[capi][0])*3600*hr()*(2 if ad else 1)); shop()
    return log,dict(L=L,n=n,tools=tools,cap=CAPS[capi][0],tap=tr(),help=hr())
if __name__=="__main__":
    for ad in (True,False):
        log,st=run(ad=ad); print("看广告翻倍离线" if ad else "不看广告")
        for nm,am,w in log: print(f"  {nm}: 第{int(w//24)+1}天, 累计在线 {am:.0f} 分钟, 距开始 {w:.0f} 小时")
        print("  终局:",st)
