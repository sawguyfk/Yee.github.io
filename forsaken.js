function loadXMLDoc() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            myFunction(this);
        }
    };
    xmlhttp.open("GET", "forsaken.xml", true);
    xmlhttp.send();
}

function myFunction(xml) {
    var x, i, xmlDoc, table;
    xmlDoc = xml.responseXML;
    table = "<tr><th>Name</th><th>HBD.</th><th>More</th></tr>";
    x = xmlDoc.getElementsByTagName("cr");
    
    for (i = 0; i < x.length; i++) {
        var name = x[i].getElementsByTagName("name")[0].childNodes[0].nodeValue;
        var HBD = x[i].getElementsByTagName("HBD")[0].childNodes[0].nodeValue;
        var more = x[i].getElementsByTagName("more")[0].childNodes[0].nodeValue;
        table += "<tr><td>" + name + "</td><td>" + HBD + "</td><td>" + more ;
    }
    document.getElementById("demo").innerHTML = table;
}