# ImagesSerpElementItem

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
**rank_group** | **number** | *group rank in SERP*. position within a group of elements with identical `type` values;. positions of elements with different `type` values are omitted from `rank_group`;. always equals `0` for `desktop` |[optional]|
**rank_absolute** | **number** | *absolute rank in SERP*. absolute position among all the elements in SERP. always equals `0` for `desktop` |[optional]|
**page** | **number** | *search results page number*. indicates the number of the SERP page on which the element is located |[optional]|
**title** | **string** | *title of the row* |[optional]|
**url** | **string** | *URL of the third-party review source* |[optional]|
**items** | **AiModeImagesElementInfo[]** | *contains arrays of elements available in the list* |[optional]|
**related_image_searches** | **RelatedImageSearchesElement[]** | *contains keywords and images related to the specified search term*. **Note:** this array is deprecated and always returns `null` |[optional]|