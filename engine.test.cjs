const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const source = readFileSync(__dirname+'/index.html','utf8')
    .split('// ENGINE START')[1].split('// ENGINE END')[0];
const {cars,run,frontier,affordable}=Function(source+';return {cars,run,frontier,affordable}')();
for(const chassis of Object.keys(cars)){
    test(chassis+' frontier matches exhaustive search across budgets',()=>{
        const curve=frontier(chassis);
        const all=[];
        for(let g=75;g<=125;g+=5)
            for(let t=0;t<3;t++)
                for(let m=300;m>=0;m-=25)
                    for(let h=200;h>=0;h-=10)
                        all.push(run(chassis,h,m,t,g));
        assert.equal(all.length,9009);
        for(let i=1;i<curve.length;i++){
            assert(curve[i].price>curve[i-1].price);
            assert(curve[i].time<curve[i-1].time);
        }
        for(let cap=26000;cap<=65000;cap+=500){
            const best=all.filter(x=>x.price<=cap).sort((a,b)=>a.time-b.time||a.price-b.price)[0];
            const chosen=affordable(curve,cap);
            assert.equal(chosen?.price,best?.price);
            assert.equal(chosen?.time,best?.time);
        }
        console.log(chassis,curve.length,'efficient builds',affordable(curve,42000));
    });
    test(chassis+' distance increases to finish',()=>{
        const {frames}=run(chassis,0,0,0,100,true);
        assert(frames.at(-2)<402.336 && frames.at(-1)>=402.336);
        assert(frames.every((x,i)=>!i||x>frames[i-1]));
    });
}
