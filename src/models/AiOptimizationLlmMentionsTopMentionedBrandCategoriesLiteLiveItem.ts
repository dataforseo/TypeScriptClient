import { AggregatedMetricsInfoTotalInfo, IAggregatedMetricsInfoTotalInfo } from "./AggregatedMetricsInfoTotalInfo";


export interface IAiOptimizationLlmMentionsTopMentionedBrandCategoriesLiteLiveItem   {
        
        /** brand categorybrand category identifier of aggregated metrics */
        brand_category?: string | undefined
        
        /** location identifierlocation of aggregated metrics */
        location?: number | undefined
        
        /** language identifierlanguage of aggregated metrics */
        language?: string | undefined
        
        /** LLM platform identifiersLLM platform of aggregated metrics */
        platform?: string | undefined
        
        /** LLM metricsmetrics aggregated by specific parameters and respective identifiers */
        metrics?: AggregatedMetricsInfoTotalInfo | undefined

    [key: string]: any;

    }

export class AiOptimizationLlmMentionsTopMentionedBrandCategoriesLiteLiveItem  implements IAiOptimizationLlmMentionsTopMentionedBrandCategoriesLiteLiveItem {

    
    /** brand categorybrand category identifier of aggregated metrics */

    brand_category?: string | undefined;

    
    /** location identifierlocation of aggregated metrics */

    location?: number | undefined;

    
    /** language identifierlanguage of aggregated metrics */

    language?: string | undefined;

    
    /** LLM platform identifiersLLM platform of aggregated metrics */

    platform?: string | undefined;

    
    /** LLM metricsmetrics aggregated by specific parameters and respective identifiers */

    metrics?: AggregatedMetricsInfoTotalInfo | undefined;

    [key: string]: any;


    constructor(data?: IAiOptimizationLlmMentionsTopMentionedBrandCategoriesLiteLiveItem) {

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
            this.brand_category = data["brand_category"];
            this.location = data["location"];
            this.language = data["language"];
            this.platform = data["platform"];
            this.metrics = data["metrics"] ? AggregatedMetricsInfoTotalInfo.fromJS(data["metrics"]) : <any>undefined;
        }
    }

    static fromJS(data: any): AiOptimizationLlmMentionsTopMentionedBrandCategoriesLiteLiveItem {
        data = typeof data === 'object' ? data : {};


        let result = new AiOptimizationLlmMentionsTopMentionedBrandCategoriesLiteLiveItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["brand_category"] = this.brand_category;
        data["location"] = this.location;
        data["language"] = this.language;
        data["platform"] = this.platform;
        data["metrics"] = this.metrics ? AggregatedMetricsInfoTotalInfo.fromJS(this.metrics)?.toJSON() : <any>undefined;
        return data;
    }
}