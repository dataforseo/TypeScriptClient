# AppendixGotoUrlConverterResultInfo

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
**goto** | **string** | *the original goto redirect URL you specified in the task* |[optional]|
**url** | **string** | *the final destination URL the goto redirect points to*. if the redirect cannot be resolved (for example, the link has expired), the field returns `null` |[optional]|