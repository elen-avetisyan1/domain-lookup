


document.getElementById('checkButton').addEventListener('click', async () => {
    const domain = document.getElementById('domainInput').value.trim();
    const result = document.getElementById('result');

    if (!domain) {
        result.textContent = 'Пожалуйста, введите домен.';
        return;
    }

    result.textContent = 'Загрузка информации...';

    const apiKey = 'at_XQCPi2mkxrXUxSkIQVTp8bATkvc9J';
    const url = `https://www.whoisxmlapi.com/whoisserver/WhoisService?apiKey=${apiKey}&domainName=${domain}&outputFormat=JSON`;

    try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка запроса к API');

    const data = await response.json();

    if (data.WhoisRecord) {
        const record = data.WhoisRecord;

        result.textContent = `
    Domain: ${record.domainName || '—'}
    Created Date: ${record.createdDate || '—'}
    Expires Date: ${record.expiresDate || '—'}
    Registrar Name :${record.registrarName || '—'}
    Hosting :${record.nameServers?.hostNames?.join('\n') || '—'}
        `;
    } else {
        result.textContent = 'Information was not found';
    }
    } catch (error) {
        result.textContent = 'Error: ' + error.message;
    }
  });
