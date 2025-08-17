const noteForm=document.getElementById('noteForm');
const notesContainer=document.getElementById('notesContainer');
const searchInput=document.getElementById('searchInput');
let notes=JSON.parse(localStorage.getItem('notesKeeper')||'[]');

function renderNotes(filter=''){
  notesContainer.innerHTML='';
  notes.filter(n=>n.title.toLowerCase().includes(filter)||n.description.toLowerCase().includes(filter)||n.tags.join(',').toLowerCase().includes(filter))
  .forEach((note,i)=>{
    const card=document.createElement('div');
    card.className='note-card';
    if(note.image){const img=document.createElement('img');img.src=note.image;card.appendChild(img);}
    const title=document.createElement('h3');title.textContent=note.title;card.appendChild(title);
    const desc=document.createElement('p');desc.textContent=note.description;card.appendChild(desc);
    if(note.tags.length){const tagsDiv=document.createElement('div');tagsDiv.className='tags';note.tags.forEach(t=>{const span=document.createElement('span');span.className='tag';span.textContent='#'+t;tagsDiv.appendChild(span);});card.appendChild(tagsDiv);}
    const actions=document.createElement('div');actions.className='card-actions';
    const editBtn=document.createElement('button');editBtn.textContent='Edit';editBtn.className='edit-btn';editBtn.onclick=()=>editNote(i);
    const delBtn=document.createElement('button');delBtn.textContent='Delete';delBtn.className='delete-btn';delBtn.onclick=()=>deleteNote(i);
    actions.appendChild(editBtn);actions.appendChild(delBtn);card.appendChild(actions);
    notesContainer.appendChild(card);
  });
}

noteForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const title=document.getElementById('title').value;
  const description=document.getElementById('description').value;
  const tags=document.getElementById('tags').value.split(',').map(t=>t.trim()).filter(t=>t);
  const imageFile=document.getElementById('image').files[0];
  let imageData='';
  if(imageFile){imageData=await toBase64(imageFile);}
  notes.push({title,description,tags,image:imageData});
  localStorage.setItem('notesKeeper',JSON.stringify(notes));
  noteForm.reset();
  renderNotes();
});

function editNote(i){
  const note=notes[i];
  document.getElementById('title').value=note.title;
  document.getElementById('description').value=note.description;
  document.getElementById('tags').value=note.tags.join(',');
  notes.splice(i,1);
  localStorage.setItem('notesKeeper',JSON.stringify(notes));
  renderNotes();
}

function deleteNote(i){
  if(confirm('Delete this note?')){
    notes.splice(i,1);
    localStorage.setItem('notesKeeper',JSON.stringify(notes));
    renderNotes();
  }
}

function toBase64(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.readAsDataURL(file);
    reader.onload=()=>resolve(reader.result);
    reader.onerror=err=>reject(err);
  });
}

searchInput.addEventListener('input',e=>{renderNotes(e.target.value.toLowerCase());});

renderNotes();
