migrate((app) => {
 let existing;
 try { existing = app.findCollectionByNameOrId('inquiries'); } catch (_) {}
 if (existing) return;
 app.save(new Collection({name:'inquiries',type:'base',listRule:null,viewRule:null,createRule:'',updateRule:null,deleteRule:null,fields:[
 {name:'name',type:'text',required:true,max:120}, {name:'email',type:'email',required:true}, {name:'business',type:'text',required:true,max:200}, {name:'market',type:'text',max:100}, {name:'service',type:'text',max:100}, {name:'message',type:'text',required:true,max:5000}, {name:'consent',type:'bool',required:true}, {name:'created',type:'autodate',onCreate:true,onUpdate:false}, {name:'updated',type:'autodate',onCreate:true,onUpdate:true}
 ]}));
}, (app) => { app.delete(app.findCollectionByNameOrId('inquiries')); });
