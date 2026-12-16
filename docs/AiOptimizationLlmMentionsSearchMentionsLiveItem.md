# AiOptimizationLlmMentionsSearchMentionsLiveItem

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
**platform** | **string** | platform received in a POST array |[optional]|
**model_name** | **string** | name of the AI model from which the data was retrievedNote: for the google platform type, the value is always google_ai_overview |[optional]|
**location_code** | **number** | location code in a POST array |[optional]|
**language_code** | **string** | language code in a POST array |[optional]|
**question** | **string** | relevant question |[optional]|
**answer** | **string** | relevant answer in markdown formatcontent of the result formatted in the markdown markup language |[optional]|
**sources** | **Sources[]** | array of sourcesthe sources the model cited or relied on in its final answerlearn more about the sources and how to retrieve LLM citation data at our Help Center |[optional]|
**search_results** | **ItemsSearchResults[]** | array of search resultsall web search outputs the model retrieved when looking up information, including duplicates and unused entriesNote: available only for chat_gpt |[optional]|
**ai_search_volume** | **number** | current AI search volume rate of a keywordlearn more about this metric here |[optional]|
**monthly_searches** | **MonthlySearchesInfo[]** | monthly AI search volume ratesarray of objects with AI search volume rates in a certain month of a year |[optional]|
**first_response_at** | **string** | date and time when the response data was first recordedin the UTC format: “yyyy-mm-dd hh-mm-ss +00:00”example:2025-10-21 06:25:30 +00:00 |[optional]|
**last_response_at** | **string** | date and time when the response data was last updatedin the UTC format: “yyyy-mm-dd hh-mm-ss +00:00”example:2025-10-21 06:25:30 +00:00 |[optional]|
**brand_entities** | **BrandEntities[]** | array of brand entitiescontains information on brands mentioned in the responseNote: available only for chat_gpt |[optional]|
**fan_out_queries** | **string[]** | array of fan-out queriescontains related search queries derived from the main query to provide a more comprehensive responseNote: available only for chat_gpt |[optional]|
**is_web_search_based** | **boolean** | indicates whether the response was generated using web search resultsif true, the model retrieved live web search results to produce the responseif false, the response was generated from the model's internal knowledge |[optional]|