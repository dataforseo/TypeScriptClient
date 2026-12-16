import { ExploreBrandsElement, IExploreBrandsElement } from "./ExploreBrandsElement";

/** @deprecated */

export interface IExploreBrandsSerpElementItem   {
        
        /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */
        rank_group?: number | undefined
        
        /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */
        rank_absolute?: number | undefined
        
        /** title of a given link element */
        title?: string | undefined
        
        /** contains arrays of elements available in the list */
        items?: ExploreBrandsElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class ExploreBrandsSerpElementItem  implements IExploreBrandsSerpElementItem {

    
    /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */

    rank_group?: number | undefined;

    
    /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */

    rank_absolute?: number | undefined;

    
    /** title of a given link element */

    title?: string | undefined;

    
    /** contains arrays of elements available in the list */

    items?: ExploreBrandsElement[] | undefined;

    [key: string]: any;


    constructor(data?: IExploreBrandsSerpElementItem) {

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
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(ExploreBrandsElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): ExploreBrandsSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new ExploreBrandsSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["rank_group"] = this.rank_group;
        data["rank_absolute"] = this.rank_absolute;
        data["title"] = this.title;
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