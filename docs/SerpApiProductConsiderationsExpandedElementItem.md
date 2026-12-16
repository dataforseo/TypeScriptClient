# SerpApiProductConsiderationsExpandedElementItem

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
**title** | **string** | *title of the carousel item* |[optional]|
**featured_title** | **string** | *the title of the featured snippets source page* |[optional]|
**breadcrumb** | **string** | *breadcrumb of the Ad element in SERP* |[optional]|
**snippet** | **string** | *text alongside the link title* |[optional]|
**domain** | **string** | *source domain* |[optional]|
**url** | **string** | *relevant URL* |[optional]|
**timestamp** | **string** | *date and time when the result was published*. in the UTC format: 'yyyy-mm-dd hh-mm-ss +00:00'. example:. `2019-11-15 12:57:46 +00:00` |[optional]|
**related_searches** | **string[]** | (('related_searches' element in SERP|https://dataforseo.com/wp-content/uploads/2020/02/window-feature-related-searches.png)) |[optional]|
**about_this_result** | **AboutThisResultElement** | *contains information from the 'About this result' panel*. **Note:** this object is deprecated and always returns null |[optional]|