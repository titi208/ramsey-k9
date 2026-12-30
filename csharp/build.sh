#!/bin/bash
# usage: build.sh nom   -> compile csharp/nom.cs avec le compilateur C# livre avec Windows, contre le runtime .NET 8
cd "$(dirname "$0")"; D="C:\\Program Files\\dotnet\\shared\\Microsoft.NETCore.App\\8.0.34"
R=(); for r in System.Private.CoreLib System.Runtime System.Console System.Collections System.Threading System.Threading.Thread System.Threading.Tasks.Parallel System.Runtime.InteropServices System.Runtime.Intrinsics System.Linq System.Runtime.Numerics; do [ -f "/c/Program Files/dotnet/shared/Microsoft.NETCore.App/8.0.34/$r.dll" ] && R+=("/r:$D\\$r.dll"); done
MSYS_NO_PATHCONV=1 /c/Windows/Microsoft.NET/Framework64/v4.0.30319/csc.exe /nologo /noconfig /nostdlib+ /optimize+ /unsafe+ /warn:0 /out:$1.dll "${R[@]}" $1.cs
echo '{"runtimeOptions":{"framework":{"name":"Microsoft.NETCore.App","version":"8.0.0"},"configProperties":{"System.Runtime.TieredPGO":true}}}' > $1.runtimeconfig.json
