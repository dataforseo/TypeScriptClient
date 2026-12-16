# AppendixGotoUrlConverterRequestInfo

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
**goto_urls** | **string[]** | *goto redirect URLs to resolve*. **required field**. an array of Google goto redirect URLs you want to convert into final destination URLs. **Note:** you can specify up to 100 URLs in this array;. goto redirect URLs that cannot be resolved (for example, expired links) are returned in the results with the `null` value in the `url` field |[optional]|
**tag** | **string** | *user-defined task identifier*. optional field. *the character limit is 255*. you can use this parameter to identify the task and match it with the result. you will find the specified `tag` value in the `data` object of the response |[optional]|