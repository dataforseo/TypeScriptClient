import { AiModeImagesElementInfo, IAiModeImagesElementInfo } from "./AiModeImagesElementInfo";
import { RatingInfo, IRatingInfo } from "./RatingInfo";
import { PriceInfo, IPriceInfo } from "./PriceInfo";
import { LinkElement, ILinkElement } from "./LinkElement";
import { FaqBox, IFaqBox } from "./FaqBox";
import { AboutThisResultElement, IAboutThisResultElement } from "./AboutThisResultElement";
import { RelatedResult, IRelatedResult } from "./RelatedResult";
import { AiModeRectangleInfo, IAiModeRectangleInfo } from "./AiModeRectangleInfo";


export interface IOrganic   {
        
        /** type of element */
        type?: string | undefined
        
        /** *group rank in SERP* position within a group of elements with identical `type` values positions of elements with different `type` values are omitted from `rank_group` */
        rank_group?: number | undefined
        
        /** *absolute rank in SERP* absolute position among all the elements in SERP */
        rank_absolute?: number | undefined
        
        /** *search results page number* indicates the number of the SERP page on which the element is located */
        page?: number | undefined
        
        /** *the alignment of the element in SERP* can take the following values: `left`, `right` */
        position?: string | undefined
        
        /** *the [XPath](https://en.wikipedia.org/wiki/XPath) of the element* */
        xpath?: string | undefined
        
        /** *domain in SERP* */
        domain?: string | undefined
        
        /** *title of the result in SERP* */
        title?: string | undefined
        
        /** *relevant URL in SERP* */
        url?: string | undefined
        
        /** *cached version of the page* */
        cache_url?: string | undefined
        
        /** *URL to a similar search* URL to a new search for the same keyword(s) [on related sites](https://support.google.com/web_mode/answer/2466433?hl=en#:~:text=Search%20for%20related%20sites) */
        related_search_url?: string | undefined
        
        /** *breadcrumb in SERP* */
        breadcrumb?: string | undefined
        
        /** *name of the website in SERP* */
        website_name?: string | undefined
        
        /** *indicates whether the element contains an `image`* **Note:** this check no longer appears in SERP */
        is_image?: boolean | undefined
        
        /** *indicates whether the element contains a `video`* **Note:** this check no longer appears in SERP */
        is_video?: boolean | undefined
        
        /** *indicates whether the element is a `featured_snippet`* **Note:** this check no longer appears in SERP */
        is_featured_snippet?: boolean | undefined
        
        /** *indicates whether the element is marked as malicious* **Note:** this check no longer appears in SERP */
        is_malicious?: boolean | undefined
        
        /** *indicates whether the element is marked as Google web story* **Note:** this check no longer appears in SERP */
        is_web_story?: boolean | undefined
        
        /** *properties detected for the SERP element* lists the properties that are true for this element each value in the array represents a detected property  example: if `is_image` is present in the array, the element contains an image possible values in the array: `is_image`, `is_video`, `is_featured_snippet`, `amp_version`, `is_malicious`, `is_web_story`, `is_highly_cited`, `from_web` equals `null` if none of the properties are detected for the element learn more about the `checks` array in [this Help Center article](https://dataforseo.com/help-center/whats-a-checks-array-in-the-google-organic-serp-api) */
        checks?: string[] | undefined
        
        /** *description of the results element in SERP* */
        description?: string | undefined
        
        /** *includes additional information appended before the result description in SERP* */
        pre_snippet?: string | undefined
        
        /** *includes additional information appended after the result description in SERP* */
        extended_snippet?: string | undefined
        
        /** *images of the element* if there are none, equals `null` */
        images?: AiModeImagesElementInfo[] | undefined
        
        /** *Accelerated Mobile Pages* indicates whether an item has the Accelerated Mobile Page (AMP) version **Note:** this check no longer appears in SERP */
        amp_version?: boolean | undefined
        
        /** *the item's rating* the popularity rate based on reviews and displayed in SERP if there is none, equals `null` */
        rating?: RatingInfo | undefined
        
        /** *pricing details* contains the pricing details of the product or service featured in the result; if there is none, equals `null` */
        price?: PriceInfo | undefined
        
        /** *words highlighted in bold within the results `description`* */
        highlighted?: string[] | undefined
        
        /** *sitelinks* the links shown below some of Google's search results if there are none, equals `null` */
        links?: LinkElement[] | undefined
        
        /** *frequently asked questions* questions and answers extension shown below some of Google's search results **Note:** this object is deprecated and always returns `null` */
        faq?: FaqBox | undefined
        
        /** *extension of the organic element* extension of the organic result containing related search queries **Note:** extension appears in SERP upon clicking on the result and then bouncing back to search results */
        extended_people_also_search?: string[] | undefined
        
        /** *contains information from the 'About this result' panel* **Note:** this object is deprecated and always returns `null` */
        about_this_result?: AboutThisResultElement | undefined
        
        /** *related result from the same domain* related result from the same domain appears as a part of the main result snippet; you can derive the `related_result` snippets as `'type': 'organic'` results by setting the `group_organic_results` parameter to `false` in the POST request */
        related_result?: RelatedResult[] | undefined
        
        /** *date and time when the result was published* in the UTC format: 'yyyy-mm-dd hh-mm-ss +00:00' example: `2019-11-15 12:57:46 +00:00` */
        timestamp?: string | undefined
        
        /** *rectangle parameters* contains cartesian coordinates and pixel dimensions of the result's snippet in SERP equals `null` if `calculate_rectangles` in the POST request is not set to `true` */
        rectangle?: AiModeRectangleInfo | undefined

    [key: string]: any;

    }

export class Organic  implements IOrganic {

    
    /** type of element */

    type?: string | undefined;

    
    /** *group rank in SERP* position within a group of elements with identical `type` values positions of elements with different `type` values are omitted from `rank_group` */

    rank_group?: number | undefined;

    
    /** *absolute rank in SERP* absolute position among all the elements in SERP */

    rank_absolute?: number | undefined;

    
    /** *search results page number* indicates the number of the SERP page on which the element is located */

    page?: number | undefined;

    
    /** *the alignment of the element in SERP* can take the following values: `left`, `right` */

    position?: string | undefined;

    
    /** *the [XPath](https://en.wikipedia.org/wiki/XPath) of the element* */

    xpath?: string | undefined;

    
    /** *domain in SERP* */

    domain?: string | undefined;

    
    /** *title of the result in SERP* */

    title?: string | undefined;

    
    /** *relevant URL in SERP* */

    url?: string | undefined;

    
    /** *cached version of the page* */

    cache_url?: string | undefined;

    
    /** *URL to a similar search* URL to a new search for the same keyword(s) [on related sites](https://support.google.com/web_mode/answer/2466433?hl=en#:~:text=Search%20for%20related%20sites) */

    related_search_url?: string | undefined;

    
    /** *breadcrumb in SERP* */

    breadcrumb?: string | undefined;

    
    /** *name of the website in SERP* */

    website_name?: string | undefined;

    
    /** *indicates whether the element contains an `image`* **Note:** this check no longer appears in SERP */

    is_image?: boolean | undefined;

    
    /** *indicates whether the element contains a `video`* **Note:** this check no longer appears in SERP */

    is_video?: boolean | undefined;

    
    /** *indicates whether the element is a `featured_snippet`* **Note:** this check no longer appears in SERP */

    is_featured_snippet?: boolean | undefined;

    
    /** *indicates whether the element is marked as malicious* **Note:** this check no longer appears in SERP */

    is_malicious?: boolean | undefined;

    
    /** *indicates whether the element is marked as Google web story* **Note:** this check no longer appears in SERP */

    is_web_story?: boolean | undefined;

    
    /** *properties detected for the SERP element* lists the properties that are true for this element each value in the array represents a detected property  example: if `is_image` is present in the array, the element contains an image possible values in the array: `is_image`, `is_video`, `is_featured_snippet`, `amp_version`, `is_malicious`, `is_web_story`, `is_highly_cited`, `from_web` equals `null` if none of the properties are detected for the element learn more about the `checks` array in [this Help Center article](https://dataforseo.com/help-center/whats-a-checks-array-in-the-google-organic-serp-api) */

    checks?: string[] | undefined;

    
    /** *description of the results element in SERP* */

    description?: string | undefined;

    
    /** *includes additional information appended before the result description in SERP* */

    pre_snippet?: string | undefined;

    
    /** *includes additional information appended after the result description in SERP* */

    extended_snippet?: string | undefined;

    
    /** *images of the element* if there are none, equals `null` */

    images?: AiModeImagesElementInfo[] | undefined;

    
    /** *Accelerated Mobile Pages* indicates whether an item has the Accelerated Mobile Page (AMP) version **Note:** this check no longer appears in SERP */

    amp_version?: boolean | undefined;

    
    /** *the item's rating* the popularity rate based on reviews and displayed in SERP if there is none, equals `null` */

    rating?: RatingInfo | undefined;

    
    /** *pricing details* contains the pricing details of the product or service featured in the result; if there is none, equals `null` */

    price?: PriceInfo | undefined;

    
    /** *words highlighted in bold within the results `description`* */

    highlighted?: string[] | undefined;

    
    /** *sitelinks* the links shown below some of Google's search results if there are none, equals `null` */

    links?: LinkElement[] | undefined;

    
    /** *frequently asked questions* questions and answers extension shown below some of Google's search results **Note:** this object is deprecated and always returns `null` */

    faq?: FaqBox | undefined;

    
    /** *extension of the organic element* extension of the organic result containing related search queries **Note:** extension appears in SERP upon clicking on the result and then bouncing back to search results */

    extended_people_also_search?: string[] | undefined;

    
    /** *contains information from the 'About this result' panel* **Note:** this object is deprecated and always returns `null` */

    about_this_result?: AboutThisResultElement | undefined;

    
    /** *related result from the same domain* related result from the same domain appears as a part of the main result snippet; you can derive the `related_result` snippets as `'type': 'organic'` results by setting the `group_organic_results` parameter to `false` in the POST request */

    related_result?: RelatedResult[] | undefined;

    
    /** *date and time when the result was published* in the UTC format: 'yyyy-mm-dd hh-mm-ss +00:00' example: `2019-11-15 12:57:46 +00:00` */

    timestamp?: string | undefined;

    
    /** *rectangle parameters* contains cartesian coordinates and pixel dimensions of the result's snippet in SERP equals `null` if `calculate_rectangles` in the POST request is not set to `true` */

    rectangle?: AiModeRectangleInfo | undefined;

    [key: string]: any;


    constructor(data?: IOrganic) {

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
            this.type = data["type"];
            this.rank_group = data["rank_group"];
            this.rank_absolute = data["rank_absolute"];
            this.page = data["page"];
            this.position = data["position"];
            this.xpath = data["xpath"];
            this.domain = data["domain"];
            this.title = data["title"];
            this.url = data["url"];
            this.cache_url = data["cache_url"];
            this.related_search_url = data["related_search_url"];
            this.breadcrumb = data["breadcrumb"];
            this.website_name = data["website_name"];
            this.is_image = data["is_image"];
            this.is_video = data["is_video"];
            this.is_featured_snippet = data["is_featured_snippet"];
            this.is_malicious = data["is_malicious"];
            this.is_web_story = data["is_web_story"];
            this.checks = data["checks"];
            this.description = data["description"];
            this.pre_snippet = data["pre_snippet"];
            this.extended_snippet = data["extended_snippet"];
            if (Array.isArray(data["images"])) {
                this.images = [];
                for (let item of data["images"]) {
                    this.images.push(AiModeImagesElementInfo.fromJS(item));
                }
            }
            this.amp_version = data["amp_version"];
            this.rating = data["rating"] ? RatingInfo.fromJS(data["rating"]) : <any>undefined;
            this.price = data["price"] ? PriceInfo.fromJS(data["price"]) : <any>undefined;
            this.highlighted = data["highlighted"];
            if (Array.isArray(data["links"])) {
                this.links = [];
                for (let item of data["links"]) {
                    this.links.push(LinkElement.fromJS(item));
                }
            }
            this.faq = data["faq"] ? FaqBox.fromJS(data["faq"]) : <any>undefined;
            this.extended_people_also_search = data["extended_people_also_search"];
            this.about_this_result = data["about_this_result"] ? AboutThisResultElement.fromJS(data["about_this_result"]) : <any>undefined;
            if (Array.isArray(data["related_result"])) {
                this.related_result = [];
                for (let item of data["related_result"]) {
                    this.related_result.push(RelatedResult.fromJS(item));
                }
            }
            this.timestamp = data["timestamp"];
            this.rectangle = data["rectangle"] ? AiModeRectangleInfo.fromJS(data["rectangle"]) : <any>undefined;
        }
    }

    static fromJS(data: any): Organic {
        data = typeof data === 'object' ? data : {};


        let result = new Organic();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["type"] = this.type;
        data["rank_group"] = this.rank_group;
        data["rank_absolute"] = this.rank_absolute;
        data["page"] = this.page;
        data["position"] = this.position;
        data["xpath"] = this.xpath;
        data["domain"] = this.domain;
        data["title"] = this.title;
        data["url"] = this.url;
        data["cache_url"] = this.cache_url;
        data["related_search_url"] = this.related_search_url;
        data["breadcrumb"] = this.breadcrumb;
        data["website_name"] = this.website_name;
        data["is_image"] = this.is_image;
        data["is_video"] = this.is_video;
        data["is_featured_snippet"] = this.is_featured_snippet;
        data["is_malicious"] = this.is_malicious;
        data["is_web_story"] = this.is_web_story;
        data["checks"] = this.checks;
        data["description"] = this.description;
        data["pre_snippet"] = this.pre_snippet;
        data["extended_snippet"] = this.extended_snippet;
        data["images"] = null;
        if (Array.isArray(this.images)) {
            data["images"] = [];
            for (let item of this.images) {
                if (item && typeof item.toJSON === "function") {
                    data["images"].push(item?.toJSON());
                }
            }
        }
        data["amp_version"] = this.amp_version;
        data["rating"] = this.rating ? RatingInfo.fromJS(this.rating)?.toJSON() : <any>undefined;
        data["price"] = this.price ? PriceInfo.fromJS(this.price)?.toJSON() : <any>undefined;
        data["highlighted"] = this.highlighted;
        data["links"] = null;
        if (Array.isArray(this.links)) {
            data["links"] = [];
            for (let item of this.links) {
                if (item && typeof item.toJSON === "function") {
                    data["links"].push(item?.toJSON());
                }
            }
        }
        data["faq"] = this.faq ? FaqBox.fromJS(this.faq)?.toJSON() : <any>undefined;
        data["extended_people_also_search"] = this.extended_people_also_search;
        data["about_this_result"] = this.about_this_result ? AboutThisResultElement.fromJS(this.about_this_result)?.toJSON() : <any>undefined;
        data["related_result"] = null;
        if (Array.isArray(this.related_result)) {
            data["related_result"] = [];
            for (let item of this.related_result) {
                if (item && typeof item.toJSON === "function") {
                    data["related_result"].push(item?.toJSON());
                }
            }
        }
        data["timestamp"] = this.timestamp;
        data["rectangle"] = this.rectangle ? AiModeRectangleInfo.fromJS(this.rectangle)?.toJSON() : <any>undefined;
        return data;
    }
}