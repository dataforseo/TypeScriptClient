import { BaseAiOptimizationLLmMentionsTargetElement, IBaseAiOptimizationLLmMentionsTargetElement } from "./BaseAiOptimizationLLmMentionsTargetElement";


export interface IAiOptimizationLlmMentionsTopMentionedPagesLiteLiveRequestInfo   {
        
        /** array of objects containing target entities required field you can specify up to 10 entities (objects) in the target field one target entity can contain either one domain or one keyword and related parameters examples: target array with a domain entity */
        target?: BaseAiOptimizationLLmMentionsTargetElement[] | undefined
        
        /** full name of search locationoptional fieldif you use this field, you don't need to specify location_code;you can receive the list of available locations of the search engine with their location_name by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */
        location_name?: string | undefined
        
        /** search location codeoptional fieldif you use this field, you don't need to specify location_nameyou can receive the list of available locations of the search engine with their location_code by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */
        location_code?: number | undefined
        
        /** full name of search languageoptional fieldif you use this field, you don't need to specify language_code;you can receive the list of available languages of the search engine with their language_name by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */
        language_name?: string | undefined
        
        /** 'search language codeoptional fieldif you use this field, you don't need to specify language_name;you can receive the list of available languages of the search engine with their language_code by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */
        language_code?: string | undefined
        
        /** target platformoptional fieldpossible values:chat_gpt, googleNote: if the platform is not specified, the data is returned for both platforms */
        platform?: string | undefined
        
        /** links source scopeoptional fieldthis parameter specifies which links will be used to extract domains and aggregation datapossible values: sources, search_resultsdefault value: sources; ;Note: if you specify search_results, the data will be available for chat_gpt only */
        links_scope?: string | undefined
        
        /** array of results filtering parametersoptional fieldyou can add several filters at once (8 filters maximum)you should set a logical operator and, or between the conditionsthe following operators are supported:=, <>, in, not_in, like, not_like, ilike, not_ilike, match, not_matchyou can use the % operator with like and not_like to match any string of zero or more charactersexample:['ai_search_volume','>',1000]The full list of possible filters is available here. */
        filters?: any[] | undefined
        
        /** array of filter expressions applied before aggregationoptional fieldyou can use this array to filter expressions applied to the raw mentions database before aggregation to limit the rows contributing to the result;you can add several filters at once (8 filters maximum)you should set a logical operator and, or between the conditionsthe following operators are supported:=, <>, in, not_in, like, not_like, ilike, not_ilike, match, not_matchyou can use the % operator with like and not_like to match any string of zero or more charactersexample:['ai_search_volume','>',1000]the full list of possible filters is available here.learn more about the initial dataset filters in this help center article. */
        initial_dataset_filters?: any[] | undefined
        
        /** maximum number of results in the items arrayoptional fieldyou can use this parameter to limit the number of data objects you receive in the items arrayminimum value: 1maximum value: 1000default value: 100 */
        limit?: number | undefined
        
        /** maximum number of elements within internal arraysoptional fieldyou can use this field to limit the number of elements within the following arrays:sources_domain, search_results_domain, brand_entities_title, brand_entities_categoryminimum value: 1maximum value: 10default value: 5 */
        internal_list_limit?: number | undefined
        
        /** results sorting rulesoptional fieldyou can use the same values as in the filters array to sort the resultspossible sorting types:asc - results will be sorted in the ascending orderdesc - results will be sorted in the descending orderyou should use a comma to set up a sorting typeexample:['ai_search_volume,desc']Note: you can set no more than three sorting rules in a single requestyou should use a comma to separate several sorting rules */
        order_by?: string[] | undefined
        
        /** offset in the results array of the returned mentions dataoptional fielddefault value: 0example: if you specify the 10 value, the first ten mentions objects in the results array will be omitted and the data will be provided for the successive objects;Note: the maximum value is 1000000 */
        offset?: number | undefined
        
        /** array of page URLs to include in the responseoptional fieldif specified, only the listed pages will be returned in the items arrayexample:['https://dataforseo.com/apis/ai-optimization-api/llm-mentions-api', 'https://dataforseo.com/apis/ai-optimization-api'] */
        include_pages?: string[] | undefined
        
        /** array of page URLs to exclude from the responseoptional fieldif specified, the listed pages will be omitted from the items arrayexample:['https://dataforseo.com/apis/ai-optimization-api/llm-mentions-api', 'https://dataforseo.com/apis/ai-optimization-api'] */
        exclude_pages?: string[] | undefined
        
        /** user-defined task identifieroptional fieldthe character limit is 255you can use this parameter to identify the task and match it with the resultyou will find the specified tag value in the data object of the response */
        tag?: string | undefined

    [key: string]: any;

    }

export class AiOptimizationLlmMentionsTopMentionedPagesLiteLiveRequestInfo  implements IAiOptimizationLlmMentionsTopMentionedPagesLiteLiveRequestInfo {

    
    /** array of objects containing target entities required field you can specify up to 10 entities (objects) in the target field one target entity can contain either one domain or one keyword and related parameters examples: target array with a domain entity */

    target?: BaseAiOptimizationLLmMentionsTargetElement[] | undefined;

    
    /** full name of search locationoptional fieldif you use this field, you don't need to specify location_code;you can receive the list of available locations of the search engine with their location_name by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */

    location_name?: string | undefined;

    
    /** search location codeoptional fieldif you use this field, you don't need to specify location_nameyou can receive the list of available locations of the search engine with their location_code by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */

    location_code?: number | undefined;

    
    /** full name of search languageoptional fieldif you use this field, you don't need to specify language_code;you can receive the list of available languages of the search engine with their language_name by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */

    language_name?: string | undefined;

    
    /** 'search language codeoptional fieldif you use this field, you don't need to specify language_name;you can receive the list of available languages of the search engine with their language_code by making a separate request to the https://api.dataforseo.com/v3/ai_optimization/llm_mentions/locations_and_languages */

    language_code?: string | undefined;

    
    /** target platformoptional fieldpossible values:chat_gpt, googleNote: if the platform is not specified, the data is returned for both platforms */

    platform?: string | undefined;

    
    /** links source scopeoptional fieldthis parameter specifies which links will be used to extract domains and aggregation datapossible values: sources, search_resultsdefault value: sources; ;Note: if you specify search_results, the data will be available for chat_gpt only */

    links_scope?: string | undefined;

    
    /** array of results filtering parametersoptional fieldyou can add several filters at once (8 filters maximum)you should set a logical operator and, or between the conditionsthe following operators are supported:=, <>, in, not_in, like, not_like, ilike, not_ilike, match, not_matchyou can use the % operator with like and not_like to match any string of zero or more charactersexample:['ai_search_volume','>',1000]The full list of possible filters is available here. */

    filters?: any[] | undefined;

    
    /** array of filter expressions applied before aggregationoptional fieldyou can use this array to filter expressions applied to the raw mentions database before aggregation to limit the rows contributing to the result;you can add several filters at once (8 filters maximum)you should set a logical operator and, or between the conditionsthe following operators are supported:=, <>, in, not_in, like, not_like, ilike, not_ilike, match, not_matchyou can use the % operator with like and not_like to match any string of zero or more charactersexample:['ai_search_volume','>',1000]the full list of possible filters is available here.learn more about the initial dataset filters in this help center article. */

    initial_dataset_filters?: any[] | undefined;

    
    /** maximum number of results in the items arrayoptional fieldyou can use this parameter to limit the number of data objects you receive in the items arrayminimum value: 1maximum value: 1000default value: 100 */

    limit?: number | undefined;

    
    /** maximum number of elements within internal arraysoptional fieldyou can use this field to limit the number of elements within the following arrays:sources_domain, search_results_domain, brand_entities_title, brand_entities_categoryminimum value: 1maximum value: 10default value: 5 */

    internal_list_limit?: number | undefined;

    
    /** results sorting rulesoptional fieldyou can use the same values as in the filters array to sort the resultspossible sorting types:asc - results will be sorted in the ascending orderdesc - results will be sorted in the descending orderyou should use a comma to set up a sorting typeexample:['ai_search_volume,desc']Note: you can set no more than three sorting rules in a single requestyou should use a comma to separate several sorting rules */

    order_by?: string[] | undefined;

    
    /** offset in the results array of the returned mentions dataoptional fielddefault value: 0example: if you specify the 10 value, the first ten mentions objects in the results array will be omitted and the data will be provided for the successive objects;Note: the maximum value is 1000000 */

    offset?: number | undefined;

    
    /** array of page URLs to include in the responseoptional fieldif specified, only the listed pages will be returned in the items arrayexample:['https://dataforseo.com/apis/ai-optimization-api/llm-mentions-api', 'https://dataforseo.com/apis/ai-optimization-api'] */

    include_pages?: string[] | undefined;

    
    /** array of page URLs to exclude from the responseoptional fieldif specified, the listed pages will be omitted from the items arrayexample:['https://dataforseo.com/apis/ai-optimization-api/llm-mentions-api', 'https://dataforseo.com/apis/ai-optimization-api'] */

    exclude_pages?: string[] | undefined;

    
    /** user-defined task identifieroptional fieldthe character limit is 255you can use this parameter to identify the task and match it with the resultyou will find the specified tag value in the data object of the response */

    tag?: string | undefined;

    [key: string]: any;


    constructor(data?: IAiOptimizationLlmMentionsTopMentionedPagesLiteLiveRequestInfo) {

    if (data) {
        for (var property in data) {
            if (data.hasOwnProperty(property))
                (<any>this)[property] = (<any>data)[property];
        }
    }

    }

    init(data?: any) {
        if (data) {
            for (var property in data) {
                if (data.hasOwnProperty(property))
                    this[property] = data[property];
            }
            if (Array.isArray(data["target"])) {
                this.target = [];
                for (let item of data["target"]) {
                    this.target.push(BaseAiOptimizationLLmMentionsTargetElement.fromJS(item));
                }
            }
            this.location_name = data["location_name"];
            this.location_code = data["location_code"];
            this.language_name = data["language_name"];
            this.language_code = data["language_code"];
            this.platform = data["platform"];
            this.links_scope = data["links_scope"];
            this.filters = data["filters"];
            this.initial_dataset_filters = data["initial_dataset_filters"];
            this.limit = data["limit"];
            this.internal_list_limit = data["internal_list_limit"];
            this.order_by = data["order_by"];
            this.offset = data["offset"];
            this.include_pages = data["include_pages"];
            this.exclude_pages = data["exclude_pages"];
            this.tag = data["tag"];
        }
    }

    static fromJS(data: any): AiOptimizationLlmMentionsTopMentionedPagesLiteLiveRequestInfo {
        data = typeof data === 'object' ? data : {};


        let result = new AiOptimizationLlmMentionsTopMentionedPagesLiteLiveRequestInfo();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["target"] = null;
        if (Array.isArray(this.target)) {
            data["target"] = [];
            for (let item of this.target) {
                if (item && typeof item.toJSON === "function") {
                    data["target"].push(item?.toJSON());
                }
            }
        }
        data["location_name"] = this.location_name;
        data["location_code"] = this.location_code;
        data["language_name"] = this.language_name;
        data["language_code"] = this.language_code;
        data["platform"] = this.platform;
        data["links_scope"] = this.links_scope;
        data["filters"] = this.filters;
        data["initial_dataset_filters"] = this.initial_dataset_filters;
        data["limit"] = this.limit;
        data["internal_list_limit"] = this.internal_list_limit;
        data["order_by"] = this.order_by;
        data["offset"] = this.offset;
        data["include_pages"] = this.include_pages;
        data["exclude_pages"] = this.exclude_pages;
        data["tag"] = this.tag;
        return data;
    }
}