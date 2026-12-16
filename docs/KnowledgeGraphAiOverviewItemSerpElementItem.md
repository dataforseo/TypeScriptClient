# KnowledgeGraphAiOverviewItemSerpElementItem

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
**page** | **number** | *search results page number*. indicates the number of the SERP page on which the element is located |[optional]|
**asynchronous_ai_overview** | **boolean** | *indicates whether the element is loaded asynchronously*. if `true`, the `ai_overview` element is loaded asynchronously;. if `false`, the `ai_overview` element is loaded from cache |[optional]|
**items** | **BaseSerpApiAiOverviewElementItem[]** | *contains arrays of elements available in the list* |[optional]|
**references** | **AiModeAiOverviewReferenceInfo[]** | *references relevant to the element*. includes references to webpages that were used to generate the `ai_overview_element` |[optional]|