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
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.messageId | Уникальный идентификатор запроса (UUID) |

\* − заполняется тем же значением, что было указано в запросе SendGetBatch.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID). Заполняется в случае успешной регистрации запроса |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса) |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае некорректной регистрации запроса |
| ResponseData.result\* | Информация о партиях (реквизитный состав см. в [реквизитах объектов](../../../Реквизиты объектов/index_/index.html#Реквизиты-партий "Реквизиты партии")) |
| ResponseData.page | Запрашиваемая страница |
| ResponseData.pages | Страниц всего |
| ResponseData.size | Размер страницы |

\* – контрактная стоимость партии не возвращается, если выполняются следующие условия:

* партия прикреплена к спецификации, имеющей единственный контракт с типом «Договор купли-продажи» или «Письмо-поручение», и отправитель (головная организация отправителя) запроса не является продавцом или покупателем по указанному контракту;
* отправитель запроса не является собственником партии или брокером.

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:CheckGetBatchRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="req">
        <ns:messageId>92b1dc4c-dccf-4656-8a50-f06f4ad2dadf</ns:messageId>
      </ns:RequestData>
    </ns:CheckGetBatchRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/batch-operation/3.0">
         <ns2:ResponseData id="responsedata">
            <ns2:messageId>92b1dc4c-dccf-4656-8a50-f06f4ad2dadf</ns2:messageId>
            <ns2:status>PREPARED</ns2:status>
            <ns2:result>
               <ns3:remains>false</ns3:remains>
               <ns3:UIN_INP>6432300000081705</ns3:UIN_INP>
               <ns3:name>ЗИ из котла</ns3:name>
               <ns3:type>PREPACK</ns3:type>
               <ns3:subType>LABELED_PREPACK</ns3:subType>
               <ns3:category>JT_BRACELET</ns3:category>
               <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
               <ns3:process>TRANSPORTATION</ns3:process>
               <ns3:status>TRANSIT</ns3:status>
               <ns3:OKPD2>32.1</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>6</ns3:quantity>
               <ns3:weight>53915000</ns3:weight>
               <ns3:uom>GRM</ns3:uom>
               <ns3:batchPrepack>
                  <ns3:metal>DM_GOLD</ns3:metal>
                  <ns3:metalList>
                     <ns3:metal>DM_PLATINUM</ns3:metal>
                     <ns3:weight>3192200</ns3:weight>
                  </ns3:metalList>
                  <ns3:metalList>
                     <ns3:metal>DM_GOLD</ns3:metal>
                     <ns3:weight>14260100</ns3:weight>
                  </ns3:metalList>
                  <ns3:stoneList>
                     <ns3:type>DIAMOND</ns3:type>
                     <ns3:classCode>910320059200102</ns3:classCode>
                     <ns3:shape>DIAMOND_KR_57</ns3:shape>
                     <ns3:quality>DIAMOND_1_GROUP</ns3:quality>
                     <ns3:color>DIAMOND_2</ns3:color>
                     <ns3:quantity>14</ns3:quantity>
                     <ns3:weight>405800</ns3:weight>
                     <ns3:uom>CTM</ns3:uom>
                  </ns3:stoneList>
                  <ns3:stoneList>
                     <ns3:type>PEARL</ns3:type>
                     <ns3:quantity>5</ns3:quantity>
                     <ns3:weight>179000</ns3:weight>
                     <ns3:uom>CTM</ns3:uom>
                  </ns3:stoneList>
                  <ns3:otherCompositionList>
                     <ns3:type>NON_PRECIOUS</ns3:type>
                     <ns3:quantity>12</ns3:quantity>
                     <ns3:weight>1200000</ns3:weight>
                  </ns3:otherCompositionList>
               </ns3:batchPrepack>
               <ns3:fpp>
                  <ns3:result>ART_MAIN</ns3:result>
                  <ns3:result>ART_CHEM_SCRAP</ns3:result>
               </ns3:fpp>
            </ns2:result>
            <ns2:page>1</ns2:page>
            <ns2:pages>1</ns2:pages>
            <ns2:size>1</ns2:size>
         </ns2:ResponseData>
      </ns2:CheckGetBatchResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение даты и статуса маркировки**
  
Ответ:

```
SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/buyingup/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>82416c79-fd66-43fc-b91c-36e987ed30f5</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>
          <ns3:remains>false</ns3:remains>
          <ns3:UIN_INP>6432300000088051</ns3:UIN_INP>
          <ns3:name>ЮИ</ns3:name>
          <ns3:type>PRODUCT</ns3:type>
          <ns3:subType>JEWERLY</ns3:subType>
          <ns3:category>JT_RING</ns3:category>
          <ns3:phase>JEWELRY_REPAIR</ns3:phase>
          <ns3:process>STORED</ns3:process>
          <ns3:status>STORING</ns3:status>
          <ns3:OKPD2>32.12</ns3:OKPD2>
          <ns3:producer>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:producer>
          <ns3:owner>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:owner>
          <ns3:keeper>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:keeper>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>300000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:batchProduct>
            <ns3:metal>DM_GOLD</ns3:metal>
            <ns3:metalList>
              <ns3:hallmark>58300</ns3:hallmark>
              <ns3:metal>DM_GOLD</ns3:metal>
              <ns3:weight>150000</ns3:weight>
            </ns3:metalList>
            <ns3:dateManufacture>2023-12-01Z</ns3:dateManufacture>
          </ns3:batchProduct>
          <ns3:property>
            <ns3:physicalMarkingStatus>Без маркировки (нет места для маркировки)</ns3:physicalMarkingStatus>
            <ns3:physicalMarkingStatusTag>MARKING_DENY_NO_PLACE</ns3:physicalMarkingStatusTag>
          </ns3:property>
          <ns3:repair>
            <ns3:repairList>SOLDERING</ns3:repairList>
            <ns3:repairList>CHENGE_SIZE</ns3:repairList>
            <ns3:repairList>DEFORMATION_REPAIR</ns3:repairList>
            <ns3:repairList>POLISHING</ns3:repairList>
            <ns3:repairList>GILDING</ns3:repairList>
            <ns3:repairList>REPAIR_LOCKS</ns3:repairList>
            <ns3:repairList>PINNING</ns3:repairList>
            <ns3:repairList>REPLACING_INSERTS</ns3:repairList>
          </ns3:repair>
        </ns2:result>
        <ns2:page>1</ns2:page>
        <ns2:pages>1</ns2:pages>
        <ns2:size>1</ns2:size>
      </ns2:ResponseData>
    </ns2:CheckGetBatchResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение сведений о сертификате/паспорте слитка**
  
Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
         <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
         <ns2:ResponseData id="responsedata">
            <ns2:messageId>be06bb80-a776-4f11-8349-47d5cb5bcd4e</ns2:messageId>
            <ns2:status>PREPARED</ns2:status>
            <ns2:result>
               <ns3:remains>false</ns3:remains>
               <ns3:UIN_INP>6432400000031534</ns3:UIN_INP>
               <ns3:name>Слиток золота мерный 100 г</ns3:name>
               <ns3:type>METAL</ns3:type>
               <ns3:subType>WEIGHTED_INGOTS</ns3:subType>
               <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
               <ns3:process>END_STAGE</ns3:process>
               <ns3:status>REMOVED</ns3:status>
               <ns3:OKPD2>32.1</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>1</ns3:quantity>
               <ns3:weight>10000000</ns3:weight>
               <ns3:uom>GRM</ns3:uom>
               <ns3:batchMetal>
                  <ns3:markType>ЗлА-1П</ns3:markType>
                  <ns3:dateManufacture>2024</ns3:dateManufacture>
                  <ns3:metal>DM_GOLD</ns3:metal>
                  <ns3:metalList>
                     <ns3:hallmark>99900</ns3:hallmark>
                     <ns3:metal>DM_GOLD</ns3:metal>
                     <ns3:weight>10000000</ns3:weight>
                     <ns3:percent>99995</ns3:percent>
                  </ns3:metalList>
                  <ns3:stamp>2421000001</ns3:stamp>
                  <!--Информация о сертификате (паспорте) слитка -->                  
                  <ns3:cert>
                    <ns3:state>DS_IC_DRAFT</ns3:state>
                    <ns3:meltingNumber>507/ш-002</ns3:meltingNumber>
                    <ns3:method>Штампование</ns3:method>
                    <ns3:baseMetal>99000</ns3:baseMetal>
                    <ns3:impurities>870</ns3:impurities>
                    <ns3:date>2024-07-13Z</ns3:date>
                    <ns3:standard>ГОСТ Р 51572-2000</ns3:standard>
                    <ns3:person>Иванов И.И.</ns3:person>
                  </ns3:cert>
               </ns3:batchMetal>
               <ns3:cheque>
                  <ns3:date>2024-04-15Z</ns3:date>
                  <ns3:number>100</ns3:number>
                  <ns3:storeNumber>99988800000446655</ns3:storeNumber>
                  <ns3:docType>INCOMING_CASH_ORDER</ns3:docType>
                  <ns3:saleType>SALE</ns3:saleType>
               </ns3:cheque>
            </ns2:result>
            <ns2:page>1</ns2:page>
            <ns2:pages>1</ns2:pages>
            <ns2:size>1</ns2:size>
         </ns2:ResponseData>
      </ns2:CheckGetBatchResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение сведений о сертификате ДК**
  
Ответ:

```
<ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
<ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
-->

<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
         <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
         <ns2:ResponseData id="responsedata">
            <ns2:messageId>67773cae-8865-4e5a-9ee4-3792e3749553</ns2:messageId>
            <ns2:status>PREPARED</ns2:status>
            <ns2:result>
               <ns3:remains>true</ns3:remains>
               <ns3:UIN_INP>6432500000000010</ns3:UIN_INP>
               <ns3:name>Обработанный ДК с сертификатом</ns3:name>
               <ns3:type>GEMSTONE</ns3:type>
               <ns3:subType>TREATED_GEMSTONES</ns3:subType>
               <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
               <ns3:process>STORED</ns3:process>
               <ns3:status>STORING</ns3:status>
               <ns3:OKPD2>32.1</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>1</ns3:quantity>
               <ns3:weight>20000</ns3:weight>
               <ns3:uom>CTM</ns3:uom>
               <ns3:batchGemstone>
                  <ns3:type>DIAMOND</ns3:type>
                  <ns3:classCode>910110030100101</ns3:classCode>
                  <ns3:dimension>DIAMOND_MASS_GROUP_30_25</ns3:dimension>
                  <ns3:shape>DIAMOND_KR_17</ns3:shape>
                  <ns3:quality>DIAMOND_1_GROUP</ns3:quality>
                  <ns3:color>DIAMOND_1</ns3:color>
                  <ns3:facet>DIAMOND_FACET_1</ns3:facet>
                  <ns3:gemNumber>1</ns3:gemNumber>
                  <ns3:weightRaw>20000</ns3:weightRaw>
                 <!-- сертификат - устаревший тэг! -->
                  <ns3:cert>
                     <ns3:certNumber>Номер_сертификата</ns3:certNumber>
                     <ns3:certDate>2025-01-11Z</ns3:certDate>
                     <ns3:certContractor>
                        <ns4:legal>
                           <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                           <ns4:OGRN>1167847225281</ns4:OGRN>
                           <ns4:INN>7813252159</ns4:INN>
                           <ns4:KPP>781301001</ns4:KPP>
                        </ns4:legal>
                        <ns4:info>
                           <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                        </ns4:info>
                     </ns3:certContractor>
                  </ns3:cert>
               </ns3:batchGemstone>
              <!-- сертификат ДК ! -->
               <ns3:cert>
                  <ns3:type>GEMSTONE</ns3:type>
                  <ns3:number>Номер_сертификата</ns3:number>
                  <ns3:date>2025-01-11Z</ns3:date>
                  <ns3:contractor>
                     <ns4:legal>
                        <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                        <ns4:OGRN>1167847225281</ns4:OGRN>
                        <ns4:INN>7813252159</ns4:INN>
                        <ns4:KPP>781301001</ns4:KPP>
                     </ns4:legal>
                     <ns4:info>
                        <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                     </ns4:info>
                  </ns3:contractor>
                  <ns3:detail>
                     <ns3:gem>
                        <ns3:state>DS_GC_REGISTRATION</ns3:state>
                        <ns3:position>должность</ns3:position>
                        <ns3:person>
                           <ns4:familyName>Фамилия</ns4:familyName>
                           <ns4:firstName>И.</ns4:firstName>
                           <ns4:secondName>О.</ns4:secondName>
                        </ns3:person>
                     </ns3:gem>
                  </ns3:detail>
               </ns3:cert>
            </ns2:result>
            <ns2:page>1</ns2:page>
            <ns2:pages>1</ns2:pages>
            <ns2:size>1</ns2:size>
         </ns2:ResponseData>
      </ns2:CheckGetBatchResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение информации о необходимости проверки легальности происхождения партий из спецификации**
  
Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>2329c7ee-26fc-49b5-98cb-b9aa174fd888</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>
          <ns3:remains>true</ns3:remains>
          <ns3:UIN_INP>6432500000010890</ns3:UIN_INP>
          <ns3:name>лом</ns3:name>
          <ns3:description>лом</ns3:description>
          <ns3:type>METAL</ns3:type>
          <ns3:subType>SCRAP_METAL</ns3:subType>
          <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
          <ns3:process>STORED</ns3:process>
          <ns3:status>COMPLETE_SET</ns3:status>
          <ns3:OKPD2>32.1</ns3:OKPD2>
          <ns3:TNVED>7101.10.000.0</ns3:TNVED>
          <ns3:producer>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:producer>
          <ns3:owner>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:owner>
          <ns3:keeper>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:keeper>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>1200000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:batchMetal>
            <ns3:metal>DM_GOLD</ns3:metal>
            <ns3:metalList>
              <ns3:metal>DM_GOLD</ns3:metal>
              <ns3:weight>1000000</ns3:weight>
            </ns3:metalList>
          </ns3:batchMetal>
          <ns3:property>
            <ns3:suspicious>true</ns3:suspicious>
          </ns3:property>
          <ns3:object>
            <ns3:itemList>
              <ns3:name>Спецификация</ns3:name>
              <ns3:number>T-00-000000540-25</ns3:number>
              <ns3:date>2025-09-17Z</ns3:date>
            </ns3:itemList>
          </ns3:object>
        </ns2:result>
        . . .
        <ns2:page>1</ns2:page>
        <ns2:pages>1</ns2:pages>
        <ns2:size>5</ns2:size>
      </ns2:ResponseData>
    </ns2:CheckGetBatchResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение сведений о лицензии, по которой добыта партия минерального сырья (доступно с версии ГИИС ДМДК 7.1.1)**
  
Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>77a54717-15e1-41ba-8ccb-704c1af5b8af</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>
          <ns3:remains>false</ns3:remains>
          <ns3:UIN_INP>6432600000000165</ns3:UIN_INP>
          <ns3:name>Минеральное сырьё</ns3:name>
          <ns3:description>акт ввода в оборот №- от 16.01.2026</ns3:description>
          <ns3:type>METAL</ns3:type>
          <ns3:subType>MINERAL_GOODS</ns3:subType>
          <ns3:category>MG_ORES_INDIGENOUS_DEPOSITS</ns3:category>
          <ns3:phase>REMAKING</ns3:phase>
          <ns3:process>STORED</ns3:process>
          <ns3:status>STORING</ns3:status>
          <ns3:OKPD2>07</ns3:OKPD2>
          <ns3:producer>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301000</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:producer>
          <ns3:owner>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301000</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:owner>
          <ns3:keeper>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301000</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:keeper>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>100000000000</ns3:weight>
          <ns3:uom>TNE</ns3:uom>
          <ns3:batchMetal>
            <ns3:metal>DM_GOLD</ns3:metal>
            <ns3:metalList>
              <ns3:metal>DM_SILVER</ns3:metal>
              <ns3:weight>69300000</ns3:weight>
            </ns3:metalList>
            <ns3:metalList>
              <ns3:metal>DM_GOLD</ns3:metal>
              <ns3:weight>25700000</ns3:weight>
            </ns3:metalList>
          </ns3:batchMetal>
          <ns3:ownerList>
            <ns3:owner>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301000</ns4:KPP>
            </ns3:owner>
            <ns3:metalList>
              <ns3:metal>DM_GOLD</ns3:metal>
              <ns3:weight>25700000</ns3:weight>
            </ns3:metalList>
            <ns3:metalList>
              <ns3:metal>DM_SILVER</ns3:metal>
              <ns3:weight>69300000</ns3:weight>
            </ns3:metalList>
          </ns3:ownerList>
          <ns3:object>
            <ns3:itemList>
              <ns3:name>Акт ввода в оборот</ns3:name>
              <ns3:number>E-00-000000017-26</ns3:number>
              <ns3:date>2026-01-16Z</ns3:date>
            </ns3:itemList>
            <ns3:itemList>
              <ns3:name>Лицензия на добычу драгоценных металлов и драгоценных камней</ns3:name>
              <ns3:number>1234567890</ns3:number>
              <ns3:date>2024-02-27Z</ns3:date>
            </ns3:itemList>
          </ns3:object>
        </ns2:result>
        <ns2:page>1</ns2:page>
        <ns2:pages>1</ns2:pages>
        <ns2:size>1</ns2:size>
      </ns2:ResponseData>
    </ns2:CheckGetBatchResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение сведений о виртуальной партии ДК (доступно с версии ГИИС ДМДК 7.2.1)** 
  
Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <ns2:CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
         <ns2:ResponseData id="responsedata">
            <ns2:messageId>ae064e62-2371-4b65-8ff1-38306b95f43a</ns2:messageId>
            <ns2:status>PREPARED</ns2:status>
            <ns2:result>
               <ns3:remains>false</ns3:remains>
               <ns3:UIN_INP>6432600000004704</ns3:UIN_INP>
               <ns3:name>130012043100000000</ns3:name>
               <ns3:type>GEMSTONE</ns3:type>
               <ns3:subType>VIRTUAL_SUPPLY_ONLY_GEMSTONES</ns3:subType>
               <ns3:phase>SORTING_GEMS</ns3:phase>
               <ns3:process>STORED</ns3:process>
               <ns3:status>STORING</ns3:status>
               <ns3:OKPD2>08.99.21.110</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>0</ns3:quantity>
               <ns3:weight>1000000</ns3:weight>
               <ns3:uom>CTM</ns3:uom>
               <ns3:batchGemstone>
                  <ns3:type>DIAMOND_RAW</ns3:type>
                  <ns3:classCode>130012043100000000</ns3:classCode>
                  <ns3:dimension>DIAMOND_RAW_DIMENSION_FROM_12_TO_11_MM</ns3:dimension>
                  <ns3:quality>DIAMOND_RAW_MXD</ns3:quality>
                  <ns3:color>DIAMOND_RAW_UNDEFINED</ns3:color>
                  <ns3:subgroup>DIAMOND_RAW_YELLOW_STONES</ns3:subgroup>
                  <ns3:process>DIAMOND_RAW_0</ns3:process>
                  <ns3:refining>DIAMOND_RAW_NO_REFINING</ns3:refining>
               </ns3:batchGemstone>
               <ns3:virtualOrRealUIN>6432600000003888</ns3:virtualOrRealUIN>
            </ns2:result>
            <ns2:page>1</ns2:page>
            <ns2:pages>1</ns2:pages>
            <ns2:size>1</ns2:size>
         </ns2:ResponseData>
      </ns2:CheckGetBatchResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример XML − Отображение сведений о монетах**
  
Отображение сведений о монете из каталога. Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
         <ResponseData id="responsedata">
          <messageId>e11f89eb-d2db-4ab2-84f5-c14b517e03b8</messageId>
          <result>
            <ns4:UIN_INP>6432600002014238</ns4:UIN_INP>
            <ns4:name>01530/5111-0535/Орден Славы 3 рубля</ns4:name>
            <ns4:description>01530/5111-0535/Орден Славы 3 рубля 2026 г.</ns4:description>
            <ns4:type>PREPACK</ns4:type>
            <ns4:subType>TPP_COINS</ns4:subType>
            <ns4:phase>DOMESTIC_TURNOVER</ns4:phase>
            <ns4:process>STORED</ns4:process>
            <ns4:status>STORING</ns4:status>
            <ns4:OKPD2>32.11.10.000</ns4:OKPD2>
            <ns4:producer>
              <ns3:legal>
                <ns3:IDTOP>ЮЛ440200110200000</ns3:IDTOP>
                <ns3:OGRN>1167847225281</ns3:OGRN>
                <ns3:INN>7813252159</ns3:INN>
                <ns3:KPP>781301001</ns3:KPP>
              </ns3:legal>
              <ns3:info>
                <ns3:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК" тест</ns3:name>
              </ns3:info>
            </ns4:producer>
            <ns4:owner>
              <ns3:legal>
                <ns3:OGRN>1027700132195</ns3:OGRN>
                <ns3:INN>7707083893</ns3:INN>
                <ns3:KPP>773601001</ns3:KPP>
              </ns3:legal>
              <ns3:info>
                <ns3:name>ПУБЛИЧНОЕ АКЦИОНЕРНОЕ ОБЩЕСТВО "СБЕРБАНК РОССИИ"</ns3:name>
              </ns3:info>
            </ns4:owner>
            <ns4:keeper>
              <ns3:legal>
                <ns3:OGRN>1027700132195</ns3:OGRN>
                <ns3:INN>7707083893</ns3:INN>
                <ns3:KPP>773601001</ns3:KPP>
              </ns3:legal>
              <ns3:info>
                <ns3:name>ПУБЛИЧНОЕ АКЦИОНЕРНОЕ ОБЩЕСТВО "СБЕРБАНК РОССИИ"</ns3:name>
              </ns3:info>
            </ns4:keeper>
            <ns4:quantity>1</ns4:quantity>
            <ns4:weight>3394000</ns4:weight>
            <ns4:uom>GRM</ns4:uom>
            <ns4:batchPrepack>
              <ns4:metal>DM_SILVER</ns4:metal>
              <ns4:metalList>
                <ns4:hallmark>92500</ns4:hallmark>
                <ns4:metal>DM_SILVER</ns4:metal>
                <ns4:weight>3110000</ns4:weight>
              </ns4:metalList>
              <ns4:identityCoin>01530</ns4:identityCoin>
              <ns4:countryName>Российская Федерация</ns4:countryName>
              <ns4:dateOfManufacture>2026</ns4:dateOfManufacture>
            </ns4:batchPrepack>
          </result>
          <page>1</page>
          <pages>1</pages>
          <size>1</size>
      </ResponseData>
    </CheckGetBatchResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

Отображение сведений об «Иной» монете (identityCoin = 00000). Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <CheckGetBatchResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
         <ResponseData id="responsedata">
            <messageId>5c248968-e8a1-4dee-922c-947fd0b0314a</messageId>
            <result>
              <ns4:UIN_INP>3802600000000543</ns4:UIN_INP>
              <ns4:name>Монета Италия 2021 г.</ns4:name>
              <ns4:description>Монета Италия 2021 г.</ns4:description>
              <ns4:type>PREPACK</ns4:type>
              <ns4:subType>TPP_COINS</ns4:subType>
              <ns4:phase>DOMESTIC_TURNOVER</ns4:phase>
              <ns4:process>STORED</ns4:process>
              <ns4:status>STORING</ns4:status>
              <ns4:OKPD2>32.11.10.000</ns4:OKPD2>
              <ns4:TNVED>7103.10.000.1</ns4:TNVED>
              <ns4:producer>
                <ns3:outer>
                  <ns3:IDNumber>00844230284</ns3:IDNumber>
                </ns3:outer>
                <ns3:info>
                  <ns3:name>Legor Group S.p.A.</ns3:name>
                </ns3:info>
              </ns4:producer>
              <ns4:owner>
               <ns3:legal>
                 <ns3:OGRN>1027700132195</ns3:OGRN>
                 <ns3:INN>7707083893</ns3:INN>
                 <ns3:KPP>773601001</ns3:KPP>
               </ns3:legal>
               <ns3:info>
                 <ns3:name>ПУБЛИЧНОЕ АКЦИОНЕРНОЕ ОБЩЕСТВО "СБЕРБАНК РОССИИ"</ns3:name>
               </ns3:info>
             </ns4:owner>
             <ns4:keeper>
               <ns3:legal>
                 <ns3:OGRN>1027700132195</ns3:OGRN>
                 <ns3:INN>7707083893</ns3:INN>
                 <ns3:KPP>773601001</ns3:KPP>
               </ns3:legal>
               <ns3:info>
                 <ns3:name>ПУБЛИЧНОЕ АКЦИОНЕРНОЕ ОБЩЕСТВО "СБЕРБАНК РОССИИ"</ns3:name>
               </ns3:info>
             </ns4:keeper>
             <ns4:quantity>1</ns4:quantity>
             <ns4:weight>1000000</ns4:weight>
             <ns4:uom>GRM</ns4:uom>
             <ns4:batchPrepack>
               <ns4:metal>DM_GOLD</ns4:metal>
               <ns4:metalList>
                 <ns4:hallmark>58500</ns4:hallmark>
                 <ns4:metal>DM_GOLD</ns4:metal>
                 <ns4:weight>500000</ns4:weight>
               </ns4:metalList>
               <ns4:identityCoin>00000</ns4:identityCoin>
               <ns4:countryName>Италия</ns4:countryName>
               <ns4:dateOfManufacture>2021</ns4:dateOfManufacture>
             </ns4:batchPrepack>
           </result>
           <page>1</page>
           <pages>1</pages>
           <size>1</size>
      </ResponseData>
    </CheckGetBatchResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## SendGetBatchHierarchy

---

Метод для получения сведений об иерархии партии по ИНП/УИН.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.UIN\_INP | Уникальный идентификационный номер партии в Системе |
| RequestData.type.parent | true – если запрашиваются сведения о родительских партиях, в противном случае параметр не указывается. |
| RequestData.type.child | true – если запрашиваются сведения о дочерних партиях, в противном случае параметр не указывается |
| RequestData.page | Запрашиваемая страница, по умолчанию 1 |
| RequestData.size | Размер страницы (не более 100 записей) |

\* − используется с версии 5.1.5. Заполняется головной организацией для выполнения действия от имени ТОП этой организации с использованием сертификата автоматизированной системы (обезличенного), загруженного в профиль информационного обмена головной организации.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID). Заполняется в случае успешной регистрации запроса |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса) |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае некорректной регистрации запроса |

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:SendGetBatchHierarchyRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="body">
        <ns:UIN_INP>6432500000004625</ns:UIN_INP>
        <ns:type>
          <ns:parent>1</ns:parent>
        </ns:type>
      </ns:RequestData>
    </ns:SendGetBatchHierarchyRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:SendGetBatchHierarchyResponse xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0" >
      <ns2:DmdkSignature>
        ... ЭЦП ...
      </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>ff443219-6c8f-42ab-96d2-b6693ee060ff</ns2:messageId>
 <ns2:status>ACCEPTED</ns2:status>
      </ns2:ResponseData>
    </ns2:SendGetBatchHierarchyResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## CheckGetBatchHierarchy

---

Метод возвращает результат обработки запроса на получение сведений об иерархии партии.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.messageId | Уникальный идентификатор запроса (UUID) |

\* − заполняется тем же значением, что было указано в запросе SendGetBatchHierarchy.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID). Заполняется в случае успешной регистрации запроса |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса) |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае некорректной регистрации запроса |
| ResponseData.result | [Краткие сведения о партиях](../../../Реквизиты объектов/index_/index.html#BatchSignType "Сведения о партии") |
| ResponseData.page | Запрашиваемая страница |
| ResponseData.pages | Страниц всего |
| ResponseData.size | Размер страницы |

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:CheckGetBatchHierarchyRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="data">
        <ns:messageId>ff443219-6c8f-42ab-96d2-b6693ee060ff</ns:messageId>
      </ns:RequestData>
    </ns:CheckGetBatchHierarchyRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckGetBatchHierarchyResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/saleoperation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns16="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>ff443219-6c8f-42ab-96d2-b6693ee060ff</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>
          <ns3:UIN_INP>6432500000004599</ns3:UIN_INP>
          <ns3:name>сырье палладий</ns3:name>
          <ns3:type>METAL</ns3:type>
          <ns3:subType>MINERAL_GOODS</ns3:subType>
          <ns3:OKPD2>32.1</ns3:OKPD2>
          <ns3:TNVED>7101.10.000.0</ns3:TNVED>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>200000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:producer>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:producer>
          <ns3:metalList> 
            <ns3:metal>DM_PALLADIUM</ns3:metal>
            <ns3:weight>200000</ns3:weight>
          </ns3:metalList>
        </ns2:result>
        <ns2:result>
          <ns3:UIN_INP>6432500000004608</ns3:UIN_INP>
          <ns3:name>сырье родий</ns3:name>
          <ns3:type>METAL</ns3:type>
          <ns3:subType>MINERAL_GOODS</ns3:subType>
          <ns3:OKPD2>32.1</ns3:OKPD2>
          <ns3:TNVED>7101.10.000.0</ns3:TNVED>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>300000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:producer>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:producer>
          <ns3:metalList> 
            <ns3:metal>DM_RHODIUM</ns3:metal>
            <ns3:weight>300000</ns3:weight>
          </ns3:metalList>
        </ns2:result>
        <ns2:result>
          <ns3:UIN_INP>6432500000004610</ns3:UIN_INP>
          <ns3:name>гранулы</ns3:name>
          <ns3:type>METAL</ns3:type>
          <ns3:subType>TECHNICAL_METAL_PRODUCTS</ns3:subType>
          <ns3:OKPD2>32.1</ns3:OKPD2>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>500000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:producer>
            <ns4:legal>
              <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:producer>
          <ns3:metalList> 
            <ns3:metal>DM_PALLADIUM</ns3:metal>
            <ns3:weight>200000</ns3:weight>
          </ns3:metalList>
          <ns3:metalList> 
            <ns3:metal>DM_RHODIUM</ns3:metal>
            <ns3:weight>300000</ns3:weight>
          </ns3:metalList>
        </ns2:result>
        <ns2:page>1</ns2:page>
        <ns2:pages>1</ns2:pages>
        <ns2:size>3</ns2:size>
      </ns2:ResponseData>
    </ns2:CheckGetBatchHierarchyResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## SendGetBatchStorage

---

Метод запрашивает данные об организациях, на реализацию которым передается партия.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.UIN\_INP | УИН/ИНП партии |
| RequestData.page | Запрашиваемая страница, по умолчанию 1 |
| RequestData.size | Размер страницы (не более 100 записей) |

\* − используется с версии 5.1.5. Заполняется головной организацией для выполнения действия от имени ТОП этой организации с использованием сертификата автоматизированной системы (обезличенного), загруженного в профиль информационного обмена головной организации.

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
    <ns:SendGetBatchStorageRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="req">
        <ns:UIN_INP>6432200004560612</ns:UIN_INP>
      </ns:RequestData>
    </ns:SendGetBatchStorageRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:SendGetBatchStorageResponse xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>14b9743e-9d5e-4c69-a687-4b28bec9035e</ns2:messageId>
        <ns2:status>ACCEPTED</ns2:status>
      </ns2:ResponseData>
    </ns2:SendGetBatchStorageResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## CheckGetBatchStorage

---

Метод возвращает результат обработки запроса на получение сведений о реализации партии.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.messageId | Уникальный идентификатор запроса (UUID) |

\* − заполняется тем же значением, что было указано в запросе SendGetBatchStorage.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID). Заполняется в случае успешной регистрации запроса |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса) |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае некорректной регистрации запроса. |
| ResponseData.result | [Сведения об организациях, на реализацию которым передана партия](../../../Реквизиты объектов/index_/index.html#Сведения-об-организациях-хранителях "Сведения об организациях") |
| ResponseData.page | Запрашиваемая страница |
| ResponseData.pages | Страниц всего |
| ResponseData.size | Размер страницы |

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:CheckGetBatchStorageRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="req">
        <ns:messageId>14b9743e-9d5e-4c69-a687-4b28bec9035e</ns:messageId>
      </ns:RequestData>
    </ns:CheckGetBatchStorageRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckGetBatchStorageResponse xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>14b9743e-9d5e-4c69-a687-4b28bec9035e</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>
          <ns4:contractor>
            <ns3:legal>
              <ns3:OGRN>1027800529657</ns3:OGRN>
              <ns3:INN>7801023299</ns3:INN>
              <ns3:KPP>781901001</ns3:KPP>
            </ns3:legal>
            <ns3:info>
              <ns3:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ААА"</ns3:name>
            </ns3:info>
          </ns4:contractor>
          <ns4:dateBegin>2022-01-02Z</ns4:dateBegin>
          <ns4:dateEnd>2022-02-01Z</ns4:dateEnd>
        </ns2:result>
        <ns2:result>
          <ns4:contractor>
            <ns3:physical>
              <ns3:OGRN>315343500004705</ns3:OGRN>
              <ns3:INN>343522308068</ns3:INN>
            </ns3:physical>
            <ns3:info>
              <ns3:name>Индивидуальный предприниматель Иванов Иван Иванович</ns3:name>
            </ns3:info>
          </ns4:contractor>
          <ns4:dateBegin>2022-02-15Z</ns4:dateBegin>
          <ns4:dateEnd>2022-05-17Z</ns4:dateEnd>
        </ns2:result>
        <ns2:result>
          <ns4:contractor>
            <ns3:legal>
              <ns3:OGRN>1027800529657</ns3:OGRN>
              <ns3:INN>7801023299</ns3:INN>
              <ns3:KPP>781901001</ns3:KPP>
            </ns3:legal>
            <ns3:info>
              <ns3:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ААА"</ns3:name>
            </ns3:info>
          </ns4:contractor>
          <ns4:dateBegin>2022-06-07Z</ns4:dateBegin>
        </ns2:result>
        <ns2:page>1</ns2:page>
        <ns2:pages>1</ns2:pages>
        <ns2:size>3</ns2:size>
      </ns2:ResponseData>
    </ns2:CheckGetBatchStorageResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## SendBatchRevision

---

Метод отправляет запрос на формирование списка партий на балансе организации (сверки) по заданному критерию. Допускается наличие только одного актуального запроса. Сформированный результат хранится до следующего вызова метода, но не более 30 дней.

Из сверки исключаются партии со статусом:

* Расформирована,
* Списана,
* Выведена из оборота,
* Черновик,
* Выведена из оборота в переходный период.

Параметры критерия выборки партий необязательны. При этом следует учитывать, что запрос будет обрабатываться длительное время и количество возвращаемых данных будет большое для постраничной выборки.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.typeList | [Типы партий](../../../Перечисления/index_/index.html#Типы-партий "Типы партий") |
| RequestData.subTypeList | [Виды партий](../../../Перечисления/index_/index.html#Виды-партий "Виды партий") |
| RequestData.phaseList | [Этапы обработки партий](../../../Перечисления/index_/index.html#Этапы-обработки "Этапы обработки партий") |
| RequestData.processList | [Стадии обработки партий](../../../Перечисления/index_/index.html#Стадии-обработки "Стадии обработки партий") |
| RequestData.statusList | [Статусы партий](../../../Перечисления/index_/index.html#Статусы-партий "Статусы партий") |
| RequestData.keeper | [Владелец (филиал)](../../../Реквизиты объектов/index_/index.html#Краткая-информация-об-участнике "Краткая информация об участнике") |

\* − используется с версии 5.1.5. Заполняется головной организацией для выполнения действия от имени ТОП этой организации с использованием сертификата автоматизированной системы (обезличенного), загруженного в профиль информационного обмена головной организации.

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
    <ns:SendBatchRevisionRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="body">
        <ns:typeList>
          <ns:type>PRODUCT</ns:type>
          <ns:type>GEMSTONE</ns:type>
        </ns:typeList>
        <ns:subTypeList>
          <ns:subType>JEWERLY</ns:subType>
          <ns:subType>TREATED_GEMSTONES</ns:subType>
        </ns:subTypeList>
        <ns:phaseList>
          <ns:phase>DOMESTIC_TURNOVER</ns:phase>
          <ns:phase>JEWELRY_REPAIR</ns:phase>
        </ns:phaseList>
        <ns:processList>
          <ns:process>PROCESSING</ns:process>
        </ns:processList>
        <ns:statusList>
          <ns:status>STORING</ns:status>
        </ns:statusList>
      </ns:RequestData>
    </ns:SendBatchRevisionRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
 <SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
<SOAP-ENV:Header/>
<SOAP-ENV:Body>
<ns2: SendBatchRevisionResponse xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0"
 xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0"
 xmlns:ns4="urn://xsd.dmdk.goznak.ru/ contractor/3.0"
 xmlns:ns5="urn://xsd.dmdk.goznak.ru/types/3.0"
 xmlns:ns6="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0">
<ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
<ns2:ResponseData id="responsedata">
<ns2:messageId> be6d129e-ff18-4285-b7db-63eff7aed669</ns2:messageId>
<ns2:status>ACCEPTED</ns2:status>
</ns2:ResponseData>
</ns2: SendBatchRevisionResponse>
</SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## CheckBatchRevision

---

Метод возвращает результат обработки запроса на формирование списка партий на балансе организации (сверки).

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.messageId | Уникальный идентификатор запроса (UUID) |

\* − заполняется тем же значением, что было указано в запросе SendBatchRevision.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID) |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса "Статус запроса") |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае возникновения ошибки в процессе обработки запроса |
| ResponseData.result | Дата и время сверки (UTC) |

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:CheckBatchRevisionRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="body">
        <ns:messageId>250fc34d-f0d0-4669-a1b7-148b6a09a595</ns:messageId>
      </ns:RequestData>
    </ns:CheckBatchRevisionRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckBatchRevisionResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/deal/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>250fc34d-f0d0-4669-a1b7-148b6a09a595</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>2023-11-15T06:51:30.784Z</ns2:result>        
      </ns2:ResponseData>
    </ns2:CheckBatchRevisionResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## SendGetBatchRevision

---

Метод отправляет запрос на получение партий из сверки, сформированной **последним** вызовом метода SendBatchRevision.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.messageId | Уникальный идентификатор запроса сверки SendBatchRevision |
| RequestData.page | Запрашиваемая страница |
| RequestData.size | Размер страницы (не более 100 записей) |

\* − используется с версии 5.1.5. Заполняется головной организацией для выполнения действия от имени ТОП этой организации с использованием сертификата автоматизированной системы (обезличенного), загруженного в профиль информационного обмена головной организации.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID). Заполняется в случае успешной регистрации запроса |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса "Статус запроса") |
| ResponseData.error | Сообщение об ошибке. Заполняется в случае некорректной регистрации запроса |

**Пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:SendGetBatchRevisionRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="body">
        <ns:messageId>250fc34d-f0d0-4669-a1b7-148b6a09a595</ns:messageId>
      </ns:RequestData>
    </ns:SendGetBatchRevisionRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:SendGetBatchRevisionResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/deal/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>5b2dd022-a23f-40ff-b64c-c71c29c2d672</ns2:messageId>
        <ns2:status>ACCEPTED</ns2:status>
      </ns2:ResponseData>
    </ns2:SendGetBatchRevisionResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## CheckGetBatchRevision

---

Метод возвращает результат обработки запроса на получение партий из сверки.

*Параметры запроса:*

| **Название параметра** | **Описание** |
| --- | --- |
| CallerSignature | Электронная подпись участника. Подписан RequestData |
| TestMessage | Признак тестового запроса |
| OGRN | ОГРН организации |
| IDTOP\* | Идентификационный код (филиала) организации в ГИИС ДМДК |
| RequestData.messageId | Уникальный идентификатор запроса (UUID) |

\* − заполняется тем же значением, что было указано в запросе SendGetBatchRevision.

*Параметры ответа:*

| **Название параметра** | **Описание** |
| --- | --- |
| DmdkSignature | Электронная подпись ГИИС ДМДК |
| ResponseData.messageId | Уникальный идентификатор запроса (UUID) |
| ResponseData.status | [Статус запроса](../../../Перечисления/index_/index.html#Статус-запроса "Статус запроса") |
| ResponseData.result | [Партии сверки](../../../Реквизиты объектов/index_/index.html#Реквизиты-партий "Реквизиты партий") |
| ResponseData.page | Запрашиваемая страница |
| ResponseData.pages | Страниц всего |
| ResponseData.size | Размер страницы |
| ResponseData.count | Партий всего |

**Базовый пример XML**
  
Запрос:

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ns="urn://xsd.dmdk.goznak.ru/exchange/3.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:CheckGetBatchRevisionRequest>
      <ns:CallerSignature> ... подпись по стандарту XMLDSig ... </ns:CallerSignature>
      <ns:RequestData id="body">
        <ns:messageId>5b2dd022-a23f-40ff-b64c-c71c29c2d672</ns:messageId>
      </ns:RequestData>
    </ns:CheckGetBatchRevisionRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <ns2:CheckGetBatchRevisionResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/deal/3.0">
      <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
      <ns2:ResponseData id="responsedata">
        <ns2:messageId>5b2dd022-a23f-40ff-b64c-c71c29c2d672</ns2:messageId>
        <ns2:status>PREPARED</ns2:status>
        <ns2:result>
          <ns3:UIN_INP>6432300000021252</ns3:UIN_INP>
          <ns3:name>Ювелирное изделие: серебро + камни</ns3:name>
          <ns3:description>ремонт</ns3:description>
          <ns3:type>PRODUCT</ns3:type>
          <ns3:subType>JEWERLY</ns3:subType>
          <ns3:category>JT_RING</ns3:category>
          <ns3:phase>JEWELRY_REPAIR</ns3:phase>
          <ns3:process>STORED</ns3:process>
          <ns3:status>STORING</ns3:status>
          <ns3:OKPD2>32.12.13.120</ns3:OKPD2>
          <ns3:keeper>
            <ns4:legal>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:keeper>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>350000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:batchProduct>
            <ns3:metal>DM_SILVER</ns3:metal>
            <ns3:hallmark>92500</ns3:hallmark>
            <ns3:metalList>
              <ns3:metal>DM_SILVER</ns3:metal>
              <ns3:weight>100000</ns3:weight>
            </ns3:metalList>
            <ns3:stoneList>
              <ns3:type>DIAMOND</ns3:type>
              <ns3:classCode>9105-----30040-</ns3:classCode>
              <ns3:shape>DIAMOND_G_56</ns3:shape>
              <ns3:quality>DIAMOND_4_GROUP</ns3:quality>
              <ns3:color>DIAMOND_3</ns3:color>
              <ns3:quantity>3</ns3:quantity>
              <ns3:weight>250000</ns3:weight>
              <ns3:uom>CTM</ns3:uom>
            </ns3:stoneList>
          </ns3:batchProduct>
          <ns3:repair>
            <ns3:repairList>DEFORMATION_REPAIR</ns3:repairList>
            <ns3:repairList>POLISHING</ns3:repairList>
          </ns3:repair>
        </ns2:result>
        <ns2:result>
          <ns3:UIN_INP>6432300000021148</ns3:UIN_INP>
          <ns3:name>ЮИ 5 АИ</ns3:name>
          <ns3:description>пересорт</ns3:description>
          <ns3:type>PRODUCT</ns3:type>
          <ns3:subType>JEWERLY</ns3:subType>
          <ns3:category>JT_RING</ns3:category>
          <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
          <ns3:process>STORED</ns3:process>
          <ns3:status>STORING</ns3:status>
          <ns3:OKPD2>32.12.13.120</ns3:OKPD2>
          <ns3:keeper>
            <ns4:legal>
              <ns4:OGRN>1167847225281</ns4:OGRN>
              <ns4:INN>7813252159</ns4:INN>
              <ns4:KPP>781301001</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
            </ns4:info>
          </ns3:keeper>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>120000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:batchProduct>
            <ns3:metal>DM_GOLD</ns3:metal>
            <ns3:hallmark>58500</ns3:hallmark>
            <ns3:metalList>
              <ns3:metal>DM_GOLD</ns3:metal>
              <ns3:weight>80000</ns3:weight>
            </ns3:metalList>
            <ns3:brand>Бренд</ns3:brand>
            <ns3:article>Артикул</ns3:article>
          </ns3:batchProduct>
          <ns3:costList>
            <ns3:type>P_SALE</ns3:type>
            <ns3:currency>RUB</ns3:currency>
            <ns3:amount>25000000</ns3:amount>
            <ns3:rateVAT>NDS_20</ns3:rateVAT>
            <ns3:amountVAT>4166666</ns3:amountVAT>
          </ns3:costList>
        </ns2:result>
        ...
        <ns2:result>
          <ns3:UIN_INP>6432300000016213</ns3:UIN_INP>
          <ns3:name>остаток</ns3:name>
          <ns3:type>PRODUCT</ns3:type>
          <ns3:subType>JEWERLY</ns3:subType>
          <ns3:category>JT_RING</ns3:category>
          <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
          <ns3:process>STORED</ns3:process>
          <ns3:status>STORING</ns3:status>
          <ns3:OKPD2>32.12</ns3:OKPD2>
          <ns3:keeper>
            <ns4:legal>
              <ns4:OGRN>10150003391</ns4:OGRN>
              <ns4:INN>9909000244</ns4:INN>
              <ns4:KPP>783551002</ns4:KPP>
            </ns4:legal>
            <ns4:info>
              <ns4:name>ФИЛИАЛ АКЦИОНЕРНОГО ОБЩЕСТВА "СИМЕНС АГ"</ns4:name>
            </ns4:info>
          </ns3:keeper>
          <ns3:quantity>1</ns3:quantity>
          <ns3:weight>500000</ns3:weight>
          <ns3:uom>GRM</ns3:uom>
          <ns3:batchProduct>
            <ns3:metal>DM_SILVER</ns3:metal>
            <ns3:hallmark>97000</ns3:hallmark>
            <ns3:metalList>
              <ns3:metal>DM_SILVER</ns3:metal>
              <ns3:weight>455500</ns3:weight>
            </ns3:metalList>
            <ns3:stoneList>
              <ns3:type>DIAMOND</ns3:type>
              <ns3:classCode>910330174920203</ns3:classCode>
              <ns3:shape>DIAMOND_KR_57</ns3:shape>
              <ns3:quality>DIAMOND_2_GROUP</ns3:quality>
              <ns3:color>DIAMOND_9_2</ns3:color>
              <ns3:quantity>100</ns3:quantity>
              <ns3:weight>1000</ns3:weight>
              <ns3:uom>GRM</ns3:uom>
            </ns3:stoneList>
          </ns3:batchProduct>
        </ns2:result>
        <ns2:page>1</ns2:page>
        <ns2:pages>121</ns2:pages>
        <ns2:size>100</ns2:size>
        <ns2:count>12045</ns2:count>
      </ns2:ResponseData>
    </ns2:CheckGetBatchRevisionResponse>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```


**Пример ответа на запрос партий на балансе художника-ювелира**
  
Ответ:

```
      <ns2:CheckGetBatchRevisionResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/types/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/batch-operation/3.0">
         <ns2:ResponseData id="responsedata">
            <ns2:messageId>8d83f949-4468-49f9-aa6e-88a08654f95a</ns2:messageId>
            <ns2:status>PREPARED</ns2:status>
            <ns2:result>
               <ns3:remains>false</ns3:remains>
               <ns3:UIN_INP>6432400000031923</ns3:UIN_INP>
               <ns3:name>продукция из дм (серебро)</ns3:name>
               <ns3:type>METAL</ns3:type>
               <ns3:subType>GRANULES_POWDERS</ns3:subType>
               <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
               <ns3:process>STORED</ns3:process>
               <ns3:status>STORING</ns3:status>
               <ns3:OKPD2>32.1</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:artist>
                     <ns4:IDTOP>ХЮ005300000800000</ns4:IDTOP>
                     <ns4:INN>610726839021</ns4:INN>
                  </ns4:artist>
                  <ns4:info>
                     <ns4:name>Иванов45 Иван45 Иванович45</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:artist>
                     <ns4:IDTOP>ХЮ005300000800000</ns4:IDTOP>
                     <ns4:INN>610726839021</ns4:INN>
                  </ns4:artist>
                  <ns4:info>
                     <ns4:name>Иванов45 Иван45 Иванович45</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>1</ns3:quantity>
               <ns3:weight>500000000</ns3:weight>
               <ns3:uom>GRM</ns3:uom>
               <ns3:batchMetal>
                  <ns3:ligatureWeight>500000000</ns3:ligatureWeight>
                  <ns3:metal>DM_SILVER</ns3:metal>
                  <ns3:metalList>
                     <ns3:hallmark>99900</ns3:hallmark>
                     <ns3:metal>DM_SILVER</ns3:metal>
                     <ns3:weight>400000000</ns3:weight>
                  </ns3:metalList>
               </ns3:batchMetal>
            </ns2:result>
            <ns2:result>
               <ns3:remains>false</ns3:remains>
               <ns3:UIN_INP>6432400000031912</ns3:UIN_INP>
               <ns3:name>продукция из дм (золото)</ns3:name>
               <ns3:type>METAL</ns3:type>
               <ns3:subType>GRANULES_POWDERS</ns3:subType>
               <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
               <ns3:process>STORED</ns3:process>
               <ns3:status>STORING</ns3:status>
               <ns3:OKPD2>32.1</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:artist>
                     <ns4:IDTOP>ХЮ005300000800000</ns4:IDTOP>
                     <ns4:INN>610726839021</ns4:INN>
                  </ns4:artist>
                  <ns4:info>
                     <ns4:name>Иванов45 Иван45 Иванович45</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:artist>
                     <ns4:IDTOP>ХЮ005300000800000</ns4:IDTOP>
                     <ns4:INN>610726839021</ns4:INN>
                  </ns4:artist>
                  <ns4:info>
                     <ns4:name>Иванов45 Иван45 Иванович45</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>1</ns3:quantity>
               <ns3:weight>120000000</ns3:weight>
               <ns3:uom>GRM</ns3:uom>
               <ns3:batchMetal>
                  <ns3:ligatureWeight>120000000</ns3:ligatureWeight>
                  <ns3:metal>DM_GOLD</ns3:metal>
                  <ns3:metalList>
                     <ns3:hallmark>99900</ns3:hallmark>
                     <ns3:metal>DM_GOLD</ns3:metal>
                     <ns3:weight>68600000</ns3:weight>
                  </ns3:metalList>
               </ns3:batchMetal>
            </ns2:result>
            <ns2:result>
               <ns3:remains>true</ns3:remains>
               <ns3:UIN_INP>6432400000031901</ns3:UIN_INP>
               <ns3:name>Бриллианты 910110015911204</ns3:name>
               <ns3:type>GEMSTONE</ns3:type>
               <ns3:subType>TREATED_GEMSTONES</ns3:subType>
               <ns3:phase>DOMESTIC_TURNOVER</ns3:phase>
               <ns3:process>STORED</ns3:process>
               <ns3:status>STORING</ns3:status>
               <ns3:OKPD2>32.12</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:OGRN>0000000000000</ns4:OGRN>
                     <ns4:INN>0000000000</ns4:INN>
                     <ns4:KPP>000000000</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>Неизвестная организация</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:artist>
                     <ns4:IDTOP>ХЮ005300000800000</ns4:IDTOP>
                     <ns4:INN>610726839021</ns4:INN>
                  </ns4:artist>
                  <ns4:info>
                     <ns4:name>Иванов45 Иван45 Иванович45</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:artist>
                     <ns4:IDTOP>ХЮ005300000800000</ns4:IDTOP>
                     <ns4:INN>610726839021</ns4:INN>
                  </ns4:artist>
                  <ns4:info>
                     <ns4:name>Иванов45 Иван45 Иванович45</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>1</ns3:quantity>
               <ns3:weight>20000</ns3:weight>
               <ns3:uom>CTM</ns3:uom>
               <ns3:batchGemstone>
                  <ns3:type>DIAMOND</ns3:type>
                  <ns3:classCode>910110015911204</ns3:classCode>
                  <ns3:dimension>DIAMOND_MASS_GROUP_15_10</ns3:dimension>
                  <ns3:shape>DIAMOND_KR_17</ns3:shape>
                  <ns3:quality>DIAMOND_12_GROUP</ns3:quality>
                  <ns3:color>DIAMOND_9_1</ns3:color>
                  <ns3:facet>DIAMOND_FACET_4</ns3:facet>
               </ns3:batchGemstone>
            </ns2:result>
            <ns2:page>1</ns2:page>
            <ns2:pages>1</ns2:pages>
            <ns2:size>3</ns2:size>
            <ns2:count>3</ns2:count>
         </ns2:ResponseData>
      </ns2:CheckGetBatchRevisionResponse>
```


**Пример ответа с информацией о сертификате (паспорте) слитка**
  
Ответ:

```
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/">
   <SOAP-ENV:Header/>
   <SOAP-ENV:Body>
      <ns2:CheckGetBatchRevisionResponse xmlns:ns10="urn://xsd.dmdk.goznak.ru/batch-operation/3.0" xmlns:ns11="urn://xsd.dmdk.goznak.ru/buyingup/3.0" xmlns:ns12="urn://xsd.dmdk.goznak.ru/deal/3.0" xmlns:ns13="urn://xsd.dmdk.goznak.ru/glossary/3.0" xmlns:ns14="urn://xsd.dmdk.goznak.ru/protocol-qca/3.0" xmlns:ns15="urn://xsd.dmdk.goznak.ru/specification/3.0" xmlns:ns2="urn://xsd.dmdk.goznak.ru/exchange/3.0" xmlns:ns3="urn://xsd.dmdk.goznak.ru/batch/3.0" xmlns:ns4="urn://xsd.dmdk.goznak.ru/contractor/3.0" xmlns:ns5="urn://xsd.dmdk.goznak.ru/document/3.0" xmlns:ns6="urn://xsd.dmdk.goznak.ru/act/3.0" xmlns:ns7="urn://xsd.dmdk.goznak.ru/arm-marking/3.0" xmlns:ns8="urn://xsd.dmdk.goznak.ru/assayreceipt/3.0" xmlns:ns9="urn://xsd.dmdk.goznak.ru/types/3.0">
         <ns2:DmdkSignature> ... подпись по стандарту XMLDSig ... </ns2:DmdkSignature>
         <ns2:ResponseData id="responsedata">
            <ns2:messageId>5281916e-e533-42aa-8963-ce2901c91d2f</ns2:messageId>
            <ns2:status>PREPARED</ns2:status>
            <ns2:result>
               <ns3:remains>false</ns3:remains>
               <ns3:UIN_INP>6432400000038020</ns3:UIN_INP>
               <ns3:name>Слиток серебра стандартный</ns3:name>
               <ns3:type>METAL</ns3:type>
               <ns3:subType>STANDARD_INGOTS</ns3:subType>
               <ns3:phase>REFINING</ns3:phase>
               <ns3:process>STORED</ns3:process>
               <ns3:status>STORING</ns3:status>
               <ns3:OKPD2>24.41.20.120</ns3:OKPD2>
               <ns3:producer>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:producer>
               <ns3:owner>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:owner>
               <ns3:keeper>
                  <ns4:legal>
                     <ns4:IDTOP>ЮЛ780300000200000</ns4:IDTOP>
                     <ns4:OGRN>1167847225281</ns4:OGRN>
                     <ns4:INN>7813252159</ns4:INN>
                     <ns4:KPP>781301001</ns4:KPP>
                  </ns4:legal>
                  <ns4:info>
                     <ns4:name>АКЦИОНЕРНОЕ ОБЩЕСТВО "ГОЗНАК"</ns4:name>
                  </ns4:info>
               </ns3:keeper>
               <ns3:quantity>1</ns3:quantity>
               <ns3:weight>100000000</ns3:weight>
               <ns3:uom>KGM</ns3:uom>
               <ns3:batchMetal>
                  <ns3:markType>Ср 999,9 м</ns3:markType>
                  <ns3:dateManufacture>2024</ns3:dateManufacture>
                  <ns3:metal>DM_SILVER</ns3:metal>
                  <ns3:metalList>
                     <ns3:hallmark>99900</ns3:hallmark>
                     <ns3:metal>DM_SILVER</ns3:metal>
                     <ns3:weight>99900000</ns3:weight>
                  </ns3:metalList>
                  <ns3:stamp>012345678900</ns3:stamp>
                  <!--Информация о сертификате (паспорте) слитка-->                  
                  <ns3:cert>
                    <ns3:state>DS_IC_REGISTRATION</ns3:state>
                    <ns3:meltingNumber>№б/н</ns3:meltingNumber>
                    <ns3:method>Штампование</ns3:method>
                    <ns3:baseMetal>99900</ns3:baseMetal>
                    <ns3:impurities>340</ns3:impurities>
                    <ns3:date>2024-06-01Z</ns3:date>
                    <ns3:standard>ГОСТ 28058-2015</ns3:standard>
                    <ns3:person>Петров П.П.</ns3:person>
                  </ns3:cert>
               </ns3:batchMetal>
            </ns2:result>
            ...    
            <ns2:page>1</ns2:page>
            <ns2:pages>2</ns2:pages>
            <ns2:size>100</ns2:size>
            <ns2:count>139</ns2:count>
         </ns2:ResponseData>
      </ns2:CheckGetBatchRevisionResponse>
   </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

---

1. Если партии запрашиваются по номеру спецификации, то возвращаются исторические данные, т.е. сведения о партии, которые были актуальны на момент принятия спецификации к учету. Таким образом, результат вызова метода SendGetBatch по УИН/ИНП партии может отличаться от результата вызова метода SendGetBatch по номеру спецификации! [↩](index.html#fnref:1 "Jump back to footnote 1 in the text")
2. Аналогично для выбора партий по номеру акта госконтроля [↩](index.html#fnref:2 "Jump back to footnote 2 in the text")[↩](index.html#fnref2:2 "Jump back to footnote 2 in the text")
3. Аналогично для выбора партий по номеру квитанции скупки [↩](index.html#fnref:3 "Jump back to footnote 3 in the text")