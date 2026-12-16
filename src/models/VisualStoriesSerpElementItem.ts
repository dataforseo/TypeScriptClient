import { AmazonLabelElement, IAmazonLabelElement } from "./AmazonLabelElement";

/** @deprecated */

export interface IVisualStoriesSerpElementItem   {
        
        /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */
        rank_group?: number | undefined
        
        /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */
        rank_absolute?: number | undefined
        
        /** contains arrays of elements available in the list */
        items?: AmazonLabelElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class VisualStoriesSerpElementItem  implements IVisualStoriesSerpElementItem {

    
    /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */

    rank_group?: number | undefined;

    
    /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */

    rank_absolute?: number | undefined;

    
    /** contains arrays of elements available in the list */

    items?: AmazonLabelElement[] | undefined;

    [key: string]: any;


    constructor(data?: IVisualStoriesSerpElementItem) {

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
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(AmazonLabelElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): VisualStoriesSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new VisualStoriesSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["rank_group"] = this.rank_group;
        data["rank_absolute"] = this.rank_absolute;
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