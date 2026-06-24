document.getElementById('checkButton').addEventListener('click', async () => {
    const domain = document.getElementById('domainInput').value.trim();
    const result = document.getElementById('result');
  
    if (!domain) {
        result.textContent = 'Please, write domain.';
        return;
    }
  
    result.textContent = 'Loading information...';
  
    const apiKey = '1ae4ac3aed574335a11b93d7f90b4d95';
    const url = `https://api.whoisfreaks.com/v1.0/whois?apiKey=${apiKey}&whois=live&domainName=${domain}`;
  
    try {
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',  
            }
        });

        if (!response.ok) {
            throw new Error(`Request error: ${response.statusText} (Status Code: ${response.status})`);
        }

        const data = await response.json();
        console.log(data); 

        if (data) {

            const createdDate = data.createdDate || data.create_date || null;
            const age = calculateDomainAge(createdDate);

            const registrarName = data?.domain_registrar || '—'; 

            

            result.innerHTML = `
                Domain: ${data.domain_name || '—'}
                <br>Created Date: ${data.create_date || '—'}
                <br>Expires Date: ${data.expiry_date || '—'}
                <br>Registrar Name: ${ data.domain_registrar.registrar_name}
                <div style="margin-top: 15px;"><b>Age: ${age.years} years, ${age.months} months, ${age.days} days</b></div>
                
            `;
        } else {
            result.textContent = 'Information was not found.';
          }
      } catch (error) {
          console.error('Fetch error:', error);  
          result.textContent = 'Error: ' + error.message;
      }
  });

  // Domain age kod
  function calculateDomainAge(createdDate) {
      if (!createdDate) {
          return { years: '-', months: '-', days: '-' };
      }
    
      const created = new Date(createdDate);
      const now = new Date();
    
      let years = now.getFullYear() - created.getFullYear();
      let months = now.getMonth() - created.getMonth();
      let days = now.getDate() - created.getDate();
    
      if (days < 0) {
          months--;
          days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      }
    
      if (months < 0) {
          years--;
          months += 12;
      }
    
      return { years, months, days };
  }
    
  // for enter button work
  document.getElementById('domainInput').addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
          document.getElementById('checkButton').click();
      }
  });  