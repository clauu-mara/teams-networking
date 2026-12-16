var teams = [
  {
    group: "Grupa 2",
    members: "Andrei,Mihai,Ioana",
    name: "Demo 1",
    url: "https://example.com/demo"
  },
  {
    group: "Grupa 2",
    members: "Adela ,Viki,Ioan",
    name: "Demo 2",
    url: "https://example.com/demo"
  }
];

//vrem sa bagam tot codul in functii
function createTable() {
  const tabelTpl = `
    <table border = 1>
    <thead>
        <tr>
            <th>Group</th>
            <th>Members</th>
            <th>Project Name</th>
            <th>Project URL</th>
        </tr>
    </thead>
    <tbody>
    </tbody>
    </table?`;
  // console.log(tabelTpl);
  // window.tabelTpl = tabelTpl; // cand vrem sa accesam variabila in consola, ca ea initial este privata, doar in acest fisier
  document.body.innerHTML = tabelTpl; // cand vrem sa adaugam un element in pagina
}

function populateTable() {
  console.table(teams);

  var r = teams.map(team => {
    // puteam folosi si forEach, dar map ne returneaza un array de stringuri, pe cand forEach nu returneaza nimic
    // puteam folosi si for
    console.info(team.group);
    const row = `  // imi transforma echipa in string
        <tr>
        <td>${team.group}</td>
        <td>${team.members}</td>
        <td>${team.name}</td>
        <td>${team.url}</td>
        </tr>
        `;
    return row;
  });
  //console.log(r);
  //este array de stringuri, asa ca ii dam join ca sa le facem un singur string
  document.querySelector("tbody").innerHTML = r.join(" ");
}

createTable();
populateTable();
