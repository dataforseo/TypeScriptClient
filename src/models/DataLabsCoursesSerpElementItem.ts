import { CoursesElement, ICoursesElement } from "./CoursesElement";

/** @deprecated */

export interface IDataLabsCoursesSerpElementItem   {
        
        /** title of the result in SERP */
        title?: string | undefined
        
        /** array of course categories contains a list of categories relevant to courses */
        categories?: string[] | undefined
        
        /** historical SERPs and related data found in the database */
        items?: CoursesElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class DataLabsCoursesSerpElementItem  implements IDataLabsCoursesSerpElementItem {

    
    /** title of the result in SERP */

    title?: string | undefined;

    
    /** array of course categories contains a list of categories relevant to courses */

    categories?: string[] | undefined;

    
    /** historical SERPs and related data found in the database */

    items?: CoursesElement[] | undefined;

    [key: string]: any;


    constructor(data?: IDataLabsCoursesSerpElementItem) {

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
            this.title = data["title"];
            this.categories = data["categories"];
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(CoursesElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): DataLabsCoursesSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new DataLabsCoursesSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["title"] = this.title;
        data["categories"] = this.categories;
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