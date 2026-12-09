# 3.2.3 Получение данных по партиям

## SendGetBatch

---

Метод отправляет запрос на получение списка партий по заданному критерию.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP | Идентификационный код (филиала) организации в ГИИС ДМДК. Заполняется головной организацией для выполнения действия от имени ТОП этой организации с использованием сертификата автоматизированной системы (обезличенного), загруженного в профиль информационного обмена головной организации |
| RequestData.UIN\_INP | УИН/ИНП партии |
| RequestData.protocolQCAID | Учетный номер протокола количественного химического анализа |
| RequestData.writeOffDocumentID | Учетный номер акта списания |
| RequestData.inventoryID | Учетный номер акта инвентаризации |
| RequestData.inventoryOut | Признак ввода или возврата партий по акту инвентаризации: *true* - сведения о партиях, выведенных из оборота, *false* - сведения о партиях, введенных в оборот |
| RequestData.batchDocumentID | Учетный номер акта ввода в оборот партий |
| RequestData.testProtocolID | Учетный номер протокола испытаний. Доступен только на тестовом контуре с новым функционалом для отладки |
| RequestData.specificationID | Учетный номер спецификации в ГИИС ДМДК [1](index.html#fn:1) |
| RequestData.actID | Учетный номер акта госконтроля в ГИИС ДМДК [2](index.html#fn:2) |
| RequestData.virtual\*\* | Отметка о полученнии виртуальных партий [2](index.html#fn:2) |
| RequestData.actYear | Год выдачи акта госконтроля |
| RequestData.buyingupID | Учетный номер квитанции / карточки залога в ГИИС ДМДК [3](index.html#fn:3) |
| RequestData.buyingupOut | Признак возврата готовой продукции по квитанции (ремонт, изготовление) |
| RequestData.protocolCertGemID | Учетный номер протокола аттестации ДК в Системе |
| RequestData.conclusionExportIngotID | Учетный номер заключения на вывоз слитков в Системе. Используется для получения списка партий из заключения |
| RequestData.setID | ИНП партии комплектации (бокса, комплекта ЮИ и т.п.) |
| RequestData.type\* | Тип партии |
| RequestData.phase\* | Этап обработки партии |
| RequestData.process\* | Стадия в рамках этапа обработки партии |
| RequestData.status\* | Статус партии |
| RequestData.owner\* | [Собственник](../../../Реквизиты объектов/index_/index.html#Краткая-информация-об-участнике "Краткая информация об участнике") |
| RequestData.keeper | [Владелец-филиал](../../../Реквизиты объектов/index_/index.html#Краткая-информация-об-участнике "Краткая информация об участнике") |
| RequestData.page | Запрашиваемая страница, по умолчанию 1 |
| RequestData.size | Размер страницы (не более 100 записей) |
| \* – Не используются. Для получения данных в разрезе указанных параметров используйте методы [SendBatchRevision](index.html#sendbatchrevision "SendBatchRevision"), [SendGetBatchRevision](index.html#sendgetbatchrevision "SendGetBatchRevision"). |  |
| \*\* – используется с версии ГИИС ДМДК 7.2.1 |  |

В качестве поисковых параметров могут быть использованы следующие поля / наборы полей, формирующих фильтр данных с условием «ИЛИ»:

1. УИН/ИНП партии;
2. Учетный номер акта списания;
3. Учетный номер акта инвентаризации с возможность указания типа партий по акту (inventoryOut);
4. Учетный номер протокола количественного химического анализа;
5. Учетный номер акта ввода в оборот;
6. Учетный номер протокола испытаний;
7. Учетный номер спецификации в ГИИС ДМДК;
8. Учетный номер акта госконтроля в ГИИС ДМДК;
9. Учетный номер квитанции / карточки залога в ГИИС ДМДК;
10. ИНП партии комплектации (бокса, комплекта ЮИ и т.п.);
11. ИНП партии комплектации (бокса, комплекта ЮИ и т.п.) "И" Учетный номер спецификации;
12. Фильтр по реквизитам партии с условием «И» (вместо указанного фильтра рекомендуем использовать метод SendBatchRevision):
      
    - тип партии;
      
    - этап обработки;
      
    - стадия партии;
      
    - статус партии;
      
    - собственник;
      
    - владелец-филиал.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID). Заполняется в случае успешной регистрации запроса |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса) |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае некорректной регистрации запроса. |

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:SendGetBatchRequest>
      <ns:CallerSignature>
... подпись по стандарту XMLDSig ...
      </ns:CallerSignature>
      <ns:RequestData id="req">
        <ns:UIN_INP>6432100000001043</ns:UIN_INP>
      </ns:RequestData>
    </ns:SendGetBatchRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:SendGetBatchResponse xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/specification/3.0" >
      <ns2:DmdkSignature>
        ... подпись по стандарту XMLDSig ...
      </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>92b1dc4c-dccf-4656-8a50-f06f4ad2dadf</ns2:messageId>
        <ns2:status>ACCEPTED</ns2:status>
      </ns2:ResponseData>
    </ns2:SendGetBatchResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Запрос списка виртуальных партий по номеру акта госконтроля (доступно с версии ГИИС ДМДК 7.2.1)**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns1="urn://xsd.dmdk.goznak.ru/contractor/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:SendGetBatchRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="body">
        <ns:actID>60-214/10002</ns:actID>
        <ns:actYear>2026</ns:actYear>
        <ns:virtual>true</ns:virtual>
      </ns:RequestData>
    </ns:SendGetBatchRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

## CheckGetBatch

---

Метод возвращает результат обработки запроса на получение списка партий.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
