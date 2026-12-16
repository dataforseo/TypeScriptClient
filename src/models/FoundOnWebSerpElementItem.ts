import { FoundOnWebElement, IFoundOnWebElement } from "./FoundOnWebElement";

/** @deprecated */

export interface IFoundOnWebSerpElementItem   {
        
        /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */
        rank_group?: number | undefined
        
        /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */
        rank_absolute?: number | undefined
        
        /** title of a given link element */
        title?: string | undefined
        
        /** search queries related to the elment */
        related_searches?: string[] | undefined
        
        /** contains arrays of elements available in the list */
        items?: FoundOnWebElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class FoundOnWebSerpElementItem  implements IFoundOnWebSerpElementItem {

    
    /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */

    rank_group?: number | undefined;

    
    /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */

    rank_absolute?: number | undefined;

    
    /** title of a given link element */

    title?: string | undefined;

    
    /** search queries related to the elment */

    related_searches?: string[] | undefined;

    
    /** contains arrays of elements available in the list */

    items?: FoundOnWebElement[] | undefined;

    [key: string]: any;


    constructor(data?: IFoundOnWebSerpElementItem) {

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
            this.rank_group = data["rank_group"];
            this.rank_absolute = data["rank_absolute"];
            this.title = data["title"];
            this.related_searches = data["related_searches"];
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(FoundOnWebElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): FoundOnWebSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new FoundOnWebSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["rank_group"] = this.rank_group;
        data["rank_absolute"] = this.rank_absolute;
        data["title"] = this.title;
        data["related_searches"] = this.related_searches;
        data["items"] = null;
        if (Array.isArray(this.items)) {
            data["items"] = [];
            for (let item of this.items) {
                if (item && typeof item.toJSON === "function") {
                    data["items"].push(item?.toJSON());
                }
            }
        }
        return data;
    }
}