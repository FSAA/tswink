import type BaseModel from './BaseModel'
import type TestClassTagPivot from './TestClassTagPivot'
import type NewUser from './NewUser'
import type NewTag from './NewTag'

// <non-auto-generated-import-declarations>
import NewTestImport from "./NewTestImport"

// </non-auto-generated-import-declarations>

export default interface NewTestClass extends BaseModel {
    anyArray?: Array<any>;
    assignment?: TestClassTagPivot;
    associativeArray?: { stringProperty: string; numberProperty: number; complexProperty: { key: string }; subArray: { [key: string]: string } };
    complexArray?: { [key: number]: { foo: boolean } };
    created_at?: string;
    deepStringArray?: Array<Array<string>>;
    docOnlyReturnType?: string;
    id?: number;
    name?: string;
    nullable_student2_count?: number;
    nullable_student_count?: number;
    php_doc_user_count?: NewUser;
    stringArray?: Array<string>;
    stringOrIntAccessor?: string | number;
    student_count?: number;
    students?: NewUser[];
    tags?: NewTag[];
    tesAnyAccessor?: any;
    testAccessor?: string;
    test_nullable_any_count?: any;
    tswinkOverride?: string;
    updated_at?: string;
    user?: NewUser;
    value?: number;

    // <non-auto-generated-class-declarations>

    newTestAttribute: any;
    newTestFunction(): any;

    // </non-auto-generated-class-declarations>
}

// <non-auto-generated-code>
export const newTestCode = true;

// </non-auto-generated-code>

export const NewTestClassConstants = {
    TEST_CONST: 45.6,
    TEST_CONST_ARRAY: ['test', 123, true],
    TEST_CONST_STRING: 'test',
    phpQualifiedClassName: 'TsWinkTests\\Units\\Input\\TestClass',
}
