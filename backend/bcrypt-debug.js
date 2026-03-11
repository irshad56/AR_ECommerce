const bcrypt=require('bcryptjs');
require('dotenv').config();
(async()=>{
  const pass=process.env.ADMIN_PASS;
  console.log('pass from env >' + pass + '<', 'length', pass.length);
  const h = await bcrypt.hash(pass,10);
  console.log('new hash', h);
  const m = await bcrypt.compare(pass,h);
  console.log('compare with itself', m);
  const stored='$2b$10$aIRf.vVt1k/cAdrCiKovJu4I1aEW3bDmvjGJ26e/Wk/bqPTHB65.G';
  console.log('stored len', stored.length);
  const m2=await bcrypt.compare(pass,stored);
  console.log('compare with stored', m2);
})();